import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  tag_groups: z
                    .array(
                      z.object({
                        id: z.int().exactOptional(),
                        name: z.string().exactOptional(),
                        one_per_topic: z.boolean().exactOptional(),
                        parent_tag_name: z.array(z.any()).exactOptional(),
                        permissions: z.object({ staff: z.int().exactOptional() }).exactOptional(),
                        tag_names: z.array(z.any()).exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
                z.strictObject({
                  tag_group: z.object({
                    id: z.int(),
                    name: z.string(),
                    one_per_topic: z.boolean(),
                    parent_tag_name: z.array(z.any()),
                    permissions: z.object({}),
                    tag_names: z.array(z.any()),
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
    validator('json', z.strictObject({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
