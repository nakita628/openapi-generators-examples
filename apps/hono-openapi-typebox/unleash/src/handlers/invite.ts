import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CreateInvitedUserSchemaSchema, UserSchemaSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const inviteHandler = new Hono()
  .get(
    '/invite/:token/validate',
    describeRoute({
      tags: ['Public signup tokens'],
      operationId: 'validatePublicSignupToken',
      summary: 'Validate signup token',
      description:
        'Check whether the provided public sign-up token exists, has not expired and is enabled',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'The ID of the error instance',
                        examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the error kind',
                        examples: ['ValidationError'],
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'A description of what went wrong.',
                        examples: [
                          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invite/:token/signup',
    describeRoute({
      tags: ['Public signup tokens'],
      operationId: 'addPublicSignupTokenUser',
      summary: 'Add a user via a signup token',
      description:
        'Create a user with the viewer root role and link them to the provided signup token',
      responses: {
        '200': {
          description: 'userSchema',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserSchemaSchema)) },
          },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'The ID of the error instance',
                        examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the error kind',
                        examples: ['ValidationError'],
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'A description of what went wrong.',
                        examples: [
                          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        description: 'The ID of the error instance',
                        examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'The name of the error kind',
                        examples: ['NameExistsError'],
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description: 'A description of what went wrong.',
                        examples: ['There is already a feature called "my-awesome-feature".'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateInvitedUserSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
