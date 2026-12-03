import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const tagGroupsJsonHandler = new Hono()
  .get(
    '/tag_groups.json',
    describeRoute({
      summary: 'Get a list of tag groups',
      tags: ['Tags'],
      operationId: 'listTagGroups',
      responses: {
        '200': {
          description: 'tags',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  tag_groups: v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      tags: v.array(
                        v.strictObject({
                          id: v.pipe(v.number(), v.integer()),
                          name: v.string(),
                          slug: v.string(),
                        }),
                      ),
                      parent_tag: v.array(
                        v.strictObject({
                          id: v.pipe(v.number(), v.integer()),
                          name: v.string(),
                          slug: v.string(),
                        }),
                      ),
                      one_per_topic: v.boolean(),
                      permissions: v.record(v.string(), v.pipe(v.number(), v.integer())),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tag_groups.json',
    describeRoute({
      summary: 'Creates a tag group',
      tags: ['Tags'],
      operationId: 'createTagGroup',
      responses: {
        '200': {
          description: 'tag group created',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  tag_group: v.object({
                    id: v.pipe(v.number(), v.integer()),
                    name: v.string(),
                    tags: v.array(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        name: v.string(),
                        slug: v.string(),
                      }),
                    ),
                    parent_tag: v.array(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        name: v.string(),
                        slug: v.string(),
                      }),
                    ),
                    one_per_topic: v.boolean(),
                    permissions: v.object({}),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', v.strictObject({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
