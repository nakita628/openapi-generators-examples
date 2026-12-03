import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DataSetListSchema } from '../components'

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

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    tags: ['metadata'],
    operationId: 'list-data-sets',
    summary: 'List available data sets',
    responses: {
      '200': {
        description: 'Returns a list of data sets',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DataSetListSchema)),
            example: {
              total: 2,
              apis: [
                {
                  apiKey: 'oa_citations',
                  apiVersionNumber: 'v1',
                  apiUrl: 'https://developer.uspto.gov/ds-api/oa_citations/v1/fields',
                  apiDocumentationUrl:
                    'https://developer.uspto.gov/ds-api-docs/index.html?url=https://developer.uspto.gov/ds-api/swagger/docs/oa_citations.json',
                },
                {
                  apiKey: 'cancer_moonshot',
                  apiVersionNumber: 'v1',
                  apiUrl: 'https://developer.uspto.gov/ds-api/cancer_moonshot/v1/fields',
                  apiDocumentationUrl:
                    'https://developer.uspto.gov/ds-api-docs/index.html?url=https://developer.uspto.gov/ds-api/swagger/docs/cancer_moonshot.json',
                },
              ],
            },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
