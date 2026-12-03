import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { DataSetListSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(DataSetListSchema)),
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
