import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EnvImpactReportSchema } from '../components'

export const envImpactHandler = new Hono().get(
  '/env-impact/:period',
  describeRoute({
    tags: ['organization'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EnvImpactReportSchema)),
          },
        },
      },
    },
    description: '[BETA] Returns environmental impact reports for an organization',
    summary: '[BETA] Retrieve organization environmental impact reports',
    operationId: 'get-env-impact',
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
