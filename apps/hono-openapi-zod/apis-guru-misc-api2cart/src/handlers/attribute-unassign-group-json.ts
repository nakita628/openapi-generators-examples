import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const attributeUnassignGroupJsonHandler = new Hono().post(
  '/attribute.unassign.group.json',
  describeRoute({
    description: 'Unassign attribute from group',
    operationId: 'AttributeUnassignGroup',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ unassigned: z.string().exactOptional() }).exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['attribute'],
  }),
  validator('query', z.object({ id: z.string(), group_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
