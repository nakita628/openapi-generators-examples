import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BlogPageSchema } from '../components'

export const blogHandler = new Hono().get(
  '/blog/:pageName:mediaTypeExtension',
  describeRoute({
    description: 'Returns pages content.',
    responses: {
      '200': {
        content: { 'application/html': { schema: resolver(BlogPageSchema) } },
        description: 'OK',
      },
      '404': { description: 'Resource not found.' },
    },
  }),
  validator('param', z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
