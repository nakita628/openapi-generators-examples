import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'visible_until?': "'end-of-availability' | 'end-of-life'" })),
  (c) => { throw new Error('Not implemented') },
)
