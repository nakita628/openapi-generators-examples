import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ServerSchema } from '../components'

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

export const serverHandler = new Hono()
  .get(
    '/server',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServerSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch Server information',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/server',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServerSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Update Server information',
      tags: ['Server'],
    }),
    validator('json', toStandardSchemaV1(ServerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
