import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const tagGroupsHandler = new Hono()
  .get(
    '/tag_groups/:id.json',
    describeRoute({
      operationId: 'getTagGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    tag_group: v.partial(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        name: v.string(),
                        one_per_topic: v.boolean(),
                        parent_tag_name: v.array(v.any()),
                        permissions: v.partial(
                          v.object({ everyone: v.pipe(v.number(), v.integer()) }),
                        ),
                        tag_names: v.array(v.any()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'notifications',
        },
      },
      summary: 'Get a single tag group',
      tags: ['Tags'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tag_groups/:id.json',
    describeRoute({
      operationId: 'updateTagGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.string(),
                    tag_group: v.partial(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        name: v.string(),
                        one_per_topic: v.boolean(),
                        parent_tag_name: v.array(v.any()),
                        permissions: v.partial(
                          v.object({ everyone: v.pipe(v.number(), v.integer()) }),
                        ),
                        tag_names: v.array(v.any()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Tag group updated',
        },
      },
      summary: 'Update tag group',
      tags: ['Tags'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
