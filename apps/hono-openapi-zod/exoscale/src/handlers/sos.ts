import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const sosHandler = new Hono().get(
  '/sos/:bucket/presigned-url',
  describeRoute({
    tags: ['sos'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(z.object({ url: z.string().exactOptional() })) },
        },
      },
    },
    description: 'Generates Presigned Download URL for SOS object',
    summary: 'Retrieve Presigned Download URL for SOS object',
    operationId: 'get-sos-presigned-url',
  }),
  validator('param', z.object({ bucket: z.string() })),
  validator('query', z.object({ key: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
