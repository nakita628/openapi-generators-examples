import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.strictObject({
                  tag_groups: z.array(
                    z.strictObject({
                      id: z.int(),
                      name: z.string(),
                      tags: z.array(
                        z.strictObject({ id: z.int(), name: z.string(), slug: z.string() }),
                      ),
                      parent_tag: z.array(
                        z.strictObject({ id: z.int(), name: z.string(), slug: z.string() }),
                      ),
                      one_per_topic: z.boolean(),
                      permissions: z.record(z.string(), z.int()),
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
                z.strictObject({
                  tag_group: z.object({
                    id: z.int(),
                    name: z.string(),
                    tags: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
                    parent_tag: z.array(
                      z.object({ id: z.int(), name: z.string(), slug: z.string() }),
                    ),
                    one_per_topic: z.boolean(),
                    permissions: z.object({}),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', z.strictObject({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
