import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const tagsJsonHandler = new Hono().get(
  '/tags.json',
  describeRoute({
    operationId: 'listTags',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'extras?': type({ 'categories?': 'unknown[]' }),
                'tags?': type(
                  type({
                    'count?': 'number.integer',
                    'id?': 'string',
                    'pm_count?': 'number.integer',
                    'target_tag?': 'string | null',
                    'text?': 'string',
                  }),
                ).array(),
              }),
            ),
          },
        },
        description: 'notifications',
      },
    },
    summary: 'Get a list of tags',
    tags: ['Tags'],
  }),
  (c) => { throw new Error('Not implemented') },
)
