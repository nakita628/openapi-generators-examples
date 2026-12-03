import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const tagsJsonHandler = new Hono().get(
  '/tags.json',
  describeRoute({
    summary: 'Get a list of tags',
    tags: ['Tags'],
    operationId: 'listTags',
    responses: {
      '200': {
        description: 'notifications',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'tags?': type(
                  type({
                    'id?': 'number.integer',
                    'text?': 'string',
                    'name?': 'string',
                    'count?': 'number.integer',
                    'pm_count?': 'number.integer',
                    'target_tag?': 'string | null',
                  }),
                ).array(),
                'extras?': type({ 'categories?': 'unknown[]' }),
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
