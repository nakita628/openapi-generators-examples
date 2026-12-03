import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ReconciliationRequestSchema, ReconciliationResponseSchema } from '../components'

export const reconciliationHandler = new Hono().post(
  '/reconciliation',
  describeRoute({
    description:
      'Content of the Reconciliation Request message.\nIt conveys Information related to the Reconciliation requested by the Sale System.',
    summary: 'Reconciliation Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReconciliationResponseSchema)),
          },
        },
        description:
          'It conveys Information related to the Reconciliation transaction processed by the POI System.\nContent of the Reconciliation Response message.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(ReconciliationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
