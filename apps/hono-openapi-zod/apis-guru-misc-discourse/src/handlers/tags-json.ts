import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const tagsJsonHandler = new Hono().get(
  '/tags.json',
  describeRoute({
    operationId: 'listTags',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                extras: z.object({ categories: z.array(z.any()).exactOptional() }).exactOptional(),
                tags: z
                  .array(
                    z.object({
                      count: z.int().exactOptional(),
                      id: z.string().exactOptional(),
                      pm_count: z.int().exactOptional(),
                      target_tag: z.string().nullable().exactOptional(),
                      text: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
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
