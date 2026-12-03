import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { IblSchema } from '../components'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    description:
      'Get the current iPlayer business layer status. This tells the caller the status of the iPlayer data, but not necessarily the overall status of the website. In the future it might include the status of the dependent data services within the BBC.',
    operationId: 'Get_Status_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IblSchema) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'Get status',
    tags: ['Metadata'],
  }),
  (c) => { throw new Error('Not implemented') },
)
