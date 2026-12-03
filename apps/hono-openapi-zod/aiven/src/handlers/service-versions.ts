import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ListServiceVersionsResponseSchema } from '../components'

export const serviceVersionsHandler = new Hono().get(
  '/service_versions',
  describeRoute({
    summary: 'List service versions',
    tags: ['Service'],
    operationId: 'ListServiceVersions',
    responses: {
      '200': {
        description: 'Response',
        content: { 'application/json': { schema: resolver(ListServiceVersionsResponseSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({
      visible_until: z
        .enum(['end-of-availability', 'end-of-life'])
        .default('end-of-availability')
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
