import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ApiCoreDtoAccountingPlanSchema, ApiCoreDtoAccountingUserSchema } from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      deprecated: false,
      operationId: 'Me_GetMe',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreDtoAccountingUserSchema) },
            'application/xml': { schema: resolver(ApiCoreDtoAccountingUserSchema) },
            'text/json': { schema: resolver(ApiCoreDtoAccountingUserSchema) },
            'text/xml': { schema: resolver(ApiCoreDtoAccountingUserSchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve current account data',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/plan',
    describeRoute({
      deprecated: false,
      operationId: 'Me_GetMePlan',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreDtoAccountingPlanSchema) },
            'application/xml': { schema: resolver(ApiCoreDtoAccountingPlanSchema) },
            'text/json': { schema: resolver(ApiCoreDtoAccountingPlanSchema) },
            'text/xml': { schema: resolver(ApiCoreDtoAccountingPlanSchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve current account plan',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
