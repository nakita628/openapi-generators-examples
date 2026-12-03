import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      locale: v.optional(v.string()),
      fallback: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '1',
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '1',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
