import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EndpointSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'get_endpoints',
    responses: {
      '200': {
        content: { 'application/vnd.vimeo.endpoint+json': { schema: resolver(EndpointSchema) } },
        description: 'Standard request.',
      },
    },
    summary: 'Get an API specification',
    tags: ['API Information'],
  }),
  validator(
    'query',
    z.object({
      openapi: z
        .stringbool()
        .meta({ examples: ['true'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
