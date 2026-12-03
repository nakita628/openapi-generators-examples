import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { OtoroshiHealthSchema } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    deprecated: false,
    description: 'Import the full state of Otoroshi as a file',
    operationId: 'health',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OtoroshiHealthSchema) } },
        description: 'Successful operation',
      },
      '400': {
        description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
      },
      '404': { description: 'Resource not found or does not exist' },
    },
    summary: 'Return current Otoroshi health',
    tags: ['health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
