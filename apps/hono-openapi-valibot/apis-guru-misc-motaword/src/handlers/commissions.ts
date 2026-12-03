import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { CommissionListSchema, ErrorSchema, ReportFilterSchema } from '../components'

export const commissionsHandler = new Hono()
  .get(
    '/commissions',
    describeRoute({
      operationId: 'getCommissions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommissionListSchema) } },
          description: 'Commissions for client.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UnauthorizedUser',
        },
      },
      summary: 'Returns a commission list of current client.',
      tags: ['Commission'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commissions',
    describeRoute({
      operationId: 'getCommissionsByFilter',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommissionListSchema) } },
          description: 'Commissions for client.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UnauthorizedUser',
        },
      },
      summary: 'Returns a commission list of current client.',
      tags: ['Commission'],
    }),
    validator('json', ReportFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
