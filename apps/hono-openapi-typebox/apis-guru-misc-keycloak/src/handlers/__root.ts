import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RealmRepresentationSchema, ServerInfoRepresentationSchema } from '../components'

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

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      responses: {
        '2XX': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServerInfoRepresentationSchema)),
            },
          },
          description: 'success',
        },
      },
      summary:
        'Get themes, social providers, auth providers, and event listeners available on this server',
      tags: ['Root'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    describeRoute({
      responses: { '2XX': { description: 'success' } },
      summary: 'Import a realm   Imports a realm from a full representation of that realm.',
      tags: ['Realms Admin'],
    }),
    validator('json', toStandardSchemaV1(RealmRepresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
