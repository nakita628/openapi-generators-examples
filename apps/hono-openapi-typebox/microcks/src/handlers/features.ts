import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const featuresHandler = new Hono().get(
  '/features/config',
  describeRoute({
    tags: ['config'],
    responses: {
      '200': { content: { 'application/json': {} }, description: 'Get features configuration' },
    },
    operationId: 'GetFeaturesConfiguration',
    summary: 'Get features configuration',
  }),
  (c) => { throw new Error('Not implemented') },
)
