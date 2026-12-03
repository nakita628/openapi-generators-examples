import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const latestpostsHandler = new Hono().get(
  '/latestposts/:topic_slug',
  describeRoute({
    description:
      'Returns a list of latest posts (`article_ids`) for a topic/niche (as classified by the Medium platform). Example of a topic/niche can be:\n* blockchain\n* relationships\n* mental-health, etc …\n\nThese are known as `topic_slugs`. At any given moment, this endpoint will return a list of 25 articles (`article_ids`).\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type({ 'latestposts?': 'string[]' })) } },
        description: 'OK',
      },
    },
    summary: 'Get Latest Posts',
    tags: ['Misc'],
  }),
  validator('param', type({ topic_slug: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
