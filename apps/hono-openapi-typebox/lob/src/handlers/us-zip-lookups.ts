import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Zip5Schema, ZipLookupsErrorResponse, ZipLookupsResponse } from '../components'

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

export const usZipLookupsHandler = new Hono().post(
  '/us_zip_lookups',
  describeRoute({
    operationId: 'zip_lookup',
    summary: 'Lookups',
    description: 'Returns information about a ZIP code',
    tags: ['Zip Lookups'],
    responses: { '200': ZipLookupsResponse, default: ZipLookupsErrorResponse },
  }),
  validator('json', toStandardSchemaV1(Zip5Schema)),
  validator('form', toStandardSchemaV1(Zip5Schema)),
  (c) => { throw new Error('Not implemented') },
)
