import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { QuotaSchema } from '../components'

export const quotaHandler = new Hono()
  .get(
    '/quota/:entity',
    describeRoute({
      tags: ['quotas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(QuotaSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Resource Quota',
      operationId: 'get-quota',
    }),
    validator('param', type({ entity: 'string' })),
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
              schema: resolver(type({ 'quotas?': type(QuotaSchema).array() })),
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
