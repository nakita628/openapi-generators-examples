import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GetTotalsRequestSchema, GetTotalsResponseSchema } from '../components'

export const gettotalsHandler = new Hono().post(
  '/gettotals',
  describeRoute({
    description:
      'It conveys information from the Sale System related to the scope and the format of the totals to be computed by the POI System.\nContent of the Get Totals Request message.',
    summary: 'GetTotals Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetTotalsResponseSchema)),
          },
        },
        description:
          'Content of the Reconciliation Response message.\nIt conveys Information related to the Reconciliation transaction processed by the POI System.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(GetTotalsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
