import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const relatedTagsHandler = new Hono().get(
  '/related_tags/:tag',
  describeRoute({
    description: 'Returns a list of `related_tags` for the given `tag`.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  given_tag: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })),
                  related_tags: v.array(
                    v.pipe(v.string(), v.metadata({ examples: ['cryptocurrency'] })),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Related Tags',
    tags: ['Misc'],
  }),
  validator(
    'param',
    v.object({ tag: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
