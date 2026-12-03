import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EndpointSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    summary: 'Get an API specification',
    description: 'This method returns a full specification for the Vimeo API.',
    operationId: 'get_endpoints',
    tags: ['API Information'],
    responses: {
      '200': {
        description: 'Standard request.',
        content: { 'application/vnd.vimeo.endpoint+json': { schema: resolver(EndpointSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({
      openapi: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
