import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CreateUserResponseSchema, UserRecordSchema, UnauthorizedResponse } from '../components'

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

export const userHandler = new Hono()
  .post(
    '/user',
    describeRoute({
      description: 'Use this endpoint to create a team member (user) record',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateUserResponseSchema)) },
          },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      summary: 'Create a user',
      tags: ['Team Members'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          admin: Type.Optional(
            Type.Boolean({
              description:
                'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
              examples: [true],
            }),
          ),
          email: Type.Optional(
            Type.String({
              description: 'The email address of the user record you want to create',
              examples: ['user@example.com'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'The name of the user record you want to create',
              examples: ['Jane Doe'],
            }),
          ),
          read_only: Type.Optional(
            Type.Boolean({
              description: 'Not used in this version of the API. For future use.',
              examples: [false],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId',
    describeRoute({
      description: "Retrieve the information associated with a user's account\n",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserRecordSchema)) },
          },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      summary: "Retrieve the information associated with a team member's user record",
      tags: ['Team Members'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userId',
    describeRoute({
      description:
        'To preserve referential integrity in the database, the user account  will not be deleted from the database. Rather, the password will be set to the empty string, effectively preventing that user from logging in. Furthermore, all active sessions for that user will be deleted, as will any password reset tokens. \n',
      responses: { '200': { description: 'Success' }, '401': UnauthorizedResponse },
      summary: "Delete a team member's user record",
      tags: ['Team Members'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
