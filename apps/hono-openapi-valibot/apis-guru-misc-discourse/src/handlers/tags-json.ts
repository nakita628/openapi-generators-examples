import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const tagsJsonHandler = new Hono().get(
  '/tags.json',
  describeRoute({
    operationId: 'listTags',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  extras: v.partial(v.object({ categories: v.array(v.any()) })),
                  tags: v.array(
                    v.partial(
                      v.object({
                        count: v.pipe(v.number(), v.integer()),
                        id: v.string(),
                        pm_count: v.pipe(v.number(), v.integer()),
                        target_tag: v.nullable(v.string()),
                        text: v.string(),
                      }),
                    ),
                  ),
                }),
              ),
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
