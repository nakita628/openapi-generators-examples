import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'locale?': 'string',
      'fallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
