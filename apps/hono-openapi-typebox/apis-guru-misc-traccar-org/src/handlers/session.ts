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

export const sessionHandler = new Hono()
  .get(
    '/session',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'OK',
        },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Fetch Session information',
      tags: ['Session'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/session',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
      },
      summary: 'Create a new Session',
      tags: ['Session'],
    }),
    validator(
      'form',
      toStandardSchemaV1(Type.Object({ email: Type.String(), password: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/session',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Close the Session',
      tags: ['Session'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
