import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  tags: v.array(
                    v.partial(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        text: v.string(),
                        name: v.string(),
                        count: v.pipe(v.number(), v.integer()),
                        pm_count: v.pipe(v.number(), v.integer()),
                        target_tag: v.nullable(v.string()),
                      }),
                    ),
                  ),
                  extras: v.partial(v.object({ categories: v.array(v.any()) })),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
