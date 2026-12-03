import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const tagGroupsJsonHandler = new Hono()
  .get(
    '/tag_groups.json',
    describeRoute({
      operationId: 'listTagGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    tag_groups: v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(v.number(), v.integer()),
                          name: v.string(),
                          one_per_topic: v.boolean(),
                          parent_tag_name: v.array(v.any()),
                          permissions: v.partial(
                            v.object({ staff: v.pipe(v.number(), v.integer()) }),
                          ),
                          tag_names: v.array(v.any()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'tags',
        },
      },
      summary: 'Get a list of tag groups',
      tags: ['Tags'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tag_groups.json',
    describeRoute({
      operationId: 'createTagGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  tag_group: v.object({
                    id: v.pipe(v.number(), v.integer()),
                    name: v.string(),
                    one_per_topic: v.boolean(),
                    parent_tag_name: v.array(v.any()),
                    permissions: v.object({}),
                    tag_names: v.array(v.any()),
                  }),
                }),
              ),
            },
          },
          description: 'tag group created',
        },
      },
      summary: 'Creates a tag group',
      tags: ['Tags'],
    }),
    validator('json', v.strictObject({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
