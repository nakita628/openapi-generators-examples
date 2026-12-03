import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { DaytonaConfigurationSchema } from '../components'

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    operationId: 'ConfigController_getConfig',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DaytonaConfigurationSchema) } },
        description: 'Daytona configuration',
      },
    },
    summary: 'Get config',
    tags: ['config'],
  }),
  (c) => { throw new Error('Not implemented') },
)
