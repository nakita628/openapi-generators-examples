import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const sosHandler = new Hono().get(
  '/sos/:bucket/presigned-url',
  describeRoute({
    tags: ['sos'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(type({ 'url?': 'string' })) } },
      },
    },
    description: 'Generates Presigned Download URL for SOS object',
    summary: 'Retrieve Presigned Download URL for SOS object',
    operationId: 'get-sos-presigned-url',
  }),
  validator('param', type({ bucket: 'string' })),
  validator('query', type({ 'key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
