import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                tags: z
                  .array(
                    z.object({
                      id: z.int().exactOptional(),
                      text: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                      count: z.int().exactOptional(),
                      pm_count: z.int().exactOptional(),
                      target_tag: z.string().nullable().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                extras: z.object({ categories: z.array(z.any()).exactOptional() }).exactOptional(),
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
