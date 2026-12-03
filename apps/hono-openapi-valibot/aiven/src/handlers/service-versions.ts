import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      visible_until: v.optional(
        v.picklist(['end-of-availability', 'end-of-life']),
        'end-of-availability',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
