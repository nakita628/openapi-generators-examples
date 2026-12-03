import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BlogArticleListSchema } from '../components'

export const blogsHandler = new Hono().get(
  '/blogs',
  describeRoute({
    operationId: 'getBlogPosts',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BlogArticleListSchema) } },
        description: 'List of blog articles',
      },
    },
    summary: 'Get blog posts - ordered by created desc by default',
    tags: ['Blog'],
  }),
  validator(
    'query',
    z.object({
      locale: z.string().exactOptional(),
      fallback: z.stringbool().exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      per_page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
