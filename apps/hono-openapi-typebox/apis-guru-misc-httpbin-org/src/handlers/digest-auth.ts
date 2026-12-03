import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const digestAuthHandler = new Hono()
  .get(
    '/digest-auth/:qop/:user/:passwd',
    describeRoute({
      responses: {
        '200': { description: 'Sucessful authentication.' },
        '401': { description: 'Unsuccessful authentication.' },
      },
      summary: 'Prompts the user for authorization using Digest Auth.',
      tags: ['Auth'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ qop: Type.String(), user: Type.String(), passwd: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm',
    describeRoute({
      responses: {
        '200': { description: 'Sucessful authentication.' },
        '401': { description: 'Unsuccessful authentication.' },
      },
      summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
      tags: ['Auth'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          qop: Type.String(),
          user: Type.String(),
          passwd: Type.String(),
          algorithm: Type.Optional(Type.String({ default: 'MD5' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm/:stale_after',
    describeRoute({
      description: 'allow settings the stale_after argument.\n',
      responses: {
        '200': { description: 'Sucessful authentication.' },
        '401': { description: 'Unsuccessful authentication.' },
      },
      summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
      tags: ['Auth'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          qop: Type.String(),
          user: Type.String(),
          passwd: Type.String(),
          algorithm: Type.Optional(Type.String({ default: 'MD5' })),
          stale_after: Type.Optional(Type.String({ default: 'never' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
