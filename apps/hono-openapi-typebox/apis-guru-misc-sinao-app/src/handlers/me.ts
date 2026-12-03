import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserSchema } from '../components'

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

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      description: 'Get current logged user, as `User` object',
      operationId: 'account.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'Success',
        },
      },
      security: [{}],
      summary: 'Get current user',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/me',
    describeRoute({
      description: 'Update current user informations',
      operationId: 'account.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'Success',
        },
      },
      security: [{}, {}],
      summary: 'Update current user',
      tags: ['Account'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          civility: Type.Optional(Type.String()),
          firstname: Type.Optional(Type.String()),
          lastname: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
          email: Type.Optional(Type.String({ format: 'email' })),
          image: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
