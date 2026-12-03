import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const featuresHandler = new Hono().get(
  '/features/config',
  describeRoute({
    operationId: 'GetFeaturesConfiguration',
    responses: {
      '200': { content: { 'application/json': {} }, description: 'Get features configuration' },
    },
    summary: 'Get features configuration',
    tags: ['config'],
  }),
  (c) => { throw new Error('Not implemented') },
)
