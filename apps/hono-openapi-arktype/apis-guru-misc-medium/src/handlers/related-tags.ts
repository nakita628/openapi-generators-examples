import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const relatedTagsHandler = new Hono().get(
  '/related_tags/:tag',
  describeRoute({
    description: 'Returns a list of `related_tags` for the given `tag`.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ 'given_tag?': 'string', 'related_tags?': 'string[]' })),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Related Tags',
    tags: ['Misc'],
  }),
  validator('param', type({ tag: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
