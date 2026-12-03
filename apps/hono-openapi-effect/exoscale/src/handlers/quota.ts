import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { QuotaSchema } from '../components'

export const quotaHandler = new Hono()
  .get(
    '/quota/:entity',
    describeRoute({
      tags: ['quotas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(QuotaSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Resource Quota',
      operationId: 'get-quota',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entity: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quota',
    describeRoute({
      tags: ['quotas', 'ccm'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ quotas: Schema.optionalKey(Schema.Array(QuotaSchema)) }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List Organization Quotas',
      operationId: 'list-quotas',
    }),
    (c) => { throw new Error('Not implemented') },
  )
