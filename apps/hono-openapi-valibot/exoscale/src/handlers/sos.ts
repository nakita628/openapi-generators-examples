import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const sosHandler = new Hono().get(
  '/sos/:bucket/presigned-url',
  describeRoute({
    tags: ['sos'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(v.partial(v.object({ url: v.string() }))) },
        },
      },
    },
    description: 'Generates Presigned Download URL for SOS object',
    summary: 'Retrieve Presigned Download URL for SOS object',
    operationId: 'get-sos-presigned-url',
  }),
  validator('param', v.object({ bucket: v.string() })),
  validator('query', v.partial(v.object({ key: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
