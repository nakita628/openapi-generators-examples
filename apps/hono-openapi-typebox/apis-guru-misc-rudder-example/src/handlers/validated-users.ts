import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ValidatedUserSchema } from '../components'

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

export const validatedUsersHandler = new Hono()
  .post(
    '/validatedUsers',
    describeRoute({
      description: 'Add and remove user from validated users',
      operationId: 'saveWorkflowUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('addUser', { description: 'The id of the action' }),
                    data: ValidatedUserSchema,
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Updated',
        },
      },
      summary: 'Update validated user list',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          validatedUsers: Type.Array(Type.String({ examples: ['John Do'] }), {
            description: 'list of user to put in validated list',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/validatedUsers/:username',
    describeRoute({
      description: 'The user is again subject to workflow validation',
      operationId: 'removeValidatedUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listUsers', { description: 'The id of the action' }),
                    data: Type.String({
                      description: 'the user removed from validated list',
                      examples: ['John Do'],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Removed user',
        },
      },
      summary: 'Remove an user from validated user list',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String({ examples: ['JaneDoe'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
