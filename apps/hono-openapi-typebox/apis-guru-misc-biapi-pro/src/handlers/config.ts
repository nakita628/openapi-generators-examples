import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ConfigLogSchema } from '../components'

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

export const configHandler = new Hono()
  .get(
    '/config',
    describeRoute({
      description: '<br><br>',
      responses: { '200': { description: 'standard HTTP response' } },
      summary: 'Get configuration of the API.',
      tags: ['Administration'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ search: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/config',
    describeRoute({
      description: '',
      responses: { '200': { description: 'standard HTTP response' } },
      summary: 'Insert/update configuration key(s)/value(s) on the API.',
      tags: ['Administration'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/logs',
    describeRoute({
      description: '<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    configlogs: Type.Array(ConfigLogSchema),
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                  }),
                ),
              ),
            },
          },
          description: 'configlogs',
        },
      },
      summary: 'Get configuration change history of the API.',
      tags: ['Administration'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          min_date: Type.Optional(Type.String({ format: 'date' })),
          max_date: Type.Optional(Type.String({ format: 'date' })),
          expand: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
