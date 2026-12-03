import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SuccessResponseSchema, TagResponseSchema, TagRemoveRequestSchema } from '../components'

export const tagHandler = new Hono()
  .get(
    '/tag',
    describeRoute({
      summary: 'Get Tag',
      description: 'Get tag information',
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'Tag information',
          content: { 'application/json': { schema: resolver(TagResponseSchema) } },
        },
      },
    }),
    validator('query', type({ tag: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tag/remove',
    describeRoute({
      summary: 'Remove Tag',
      description: 'Remove a tag',
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'Tag removed successfully',
          content: { 'application/json': { schema: resolver(SuccessResponseSchema) } },
        },
      },
    }),
    validator('json', TagRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
