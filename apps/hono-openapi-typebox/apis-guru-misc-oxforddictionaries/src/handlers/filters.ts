import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FiltersSchema } from '../components'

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

export const filtersHandler = new Hono()
  .get(
    '/filters',
    describeRoute({
      description: 'Returns a list of all the valid filters to construct API calls.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FiltersSchema)) } },
          description: 'Successful response.',
        },
        '500': { description: 'Internal Error. An error occurred while processing the data.' },
      },
      summary: 'Lists available filters',
      tags: ['Utility'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.Optional(Type.String({ default: '5037d509' })),
          app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/filters/:endpoint',
    describeRoute({
      description:
        'Returns a list of all the valid filters for a given endpoint to construct API calls.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FiltersSchema)) } },
          description: 'Successful response.',
        },
        '404': { description: 'Unknown endpoint.' },
        '500': { description: 'Internal Error. An error occurred while processing the data.' },
      },
      summary: 'Lists available filters for specific endpoint',
      tags: ['Utility'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          endpoint: Type.Union([
            Type.Literal('entries'),
            Type.Literal('inflections'),
            Type.Literal('translations'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.Optional(Type.String({ default: '5037d509' })),
          app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
