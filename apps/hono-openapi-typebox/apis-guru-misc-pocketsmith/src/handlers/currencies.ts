import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CurrencySchema, _404Response } from '../components'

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

export const currenciesHandler = new Hono()
  .get(
    '/currencies',
    describeRoute({
      description: 'Lists currencies supported by PocketSmith.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CurrencySchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'List currencies',
      tags: ['Currencies'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/currencies/:id',
    describeRoute({
      description: 'Gets a particular currency by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CurrencySchema)) } },
          description: 'Success',
        },
        '404': _404Response,
      },
      summary: 'Get currency',
      tags: ['Currencies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
