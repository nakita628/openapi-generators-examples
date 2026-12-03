import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const relatedTagsHandler = new Hono().get(
  '/related_tags/:tag',
  describeRoute({
    description: 'Returns a list of `related_tags` for the given `tag`.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                given_tag: z
                  .string()
                  .meta({ examples: ['blockchain'] })
                  .exactOptional(),
                related_tags: z
                  .array(z.string().meta({ examples: ['cryptocurrency'] }))
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Related Tags',
    tags: ['Misc'],
  }),
  validator('param', z.object({ tag: z.string().meta({ examples: ['blockchain'] }) })),
  (c) => { throw new Error('Not implemented') },
)
