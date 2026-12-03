import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const tagGroupsHandler = new Hono()
  .get(
    '/tag_groups/:id.json',
    describeRoute({
      summary: 'Get a single tag group',
      tags: ['Tags'],
      operationId: 'getTagGroup',
      responses: {
        '200': {
          description: 'notifications',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  tag_group: z
                    .object({
                      id: z.int().exactOptional(),
                      name: z.string().exactOptional(),
                      tag_names: z.array(z.any()).exactOptional(),
                      parent_tag_name: z.array(z.any()).exactOptional(),
                      one_per_topic: z.boolean().exactOptional(),
                      permissions: z.object({ everyone: z.int().exactOptional() }).exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tag_groups/:id.json',
    describeRoute({
      summary: 'Update tag group',
      tags: ['Tags'],
      operationId: 'updateTagGroup',
      responses: {
        '200': {
          description: 'Tag group updated',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.string().exactOptional(),
                  tag_group: z
                    .object({
                      id: z.int().exactOptional(),
                      name: z.string().exactOptional(),
                      tag_names: z.array(z.any()).exactOptional(),
                      parent_tag_name: z.array(z.any()).exactOptional(),
                      one_per_topic: z.boolean().exactOptional(),
                      permissions: z.object({ everyone: z.int().exactOptional() }).exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
