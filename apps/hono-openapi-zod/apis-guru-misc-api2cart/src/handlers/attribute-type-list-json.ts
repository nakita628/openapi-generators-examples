import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const attributeTypeListJsonHandler = new Hono().get(
  '/attribute.type.list.json',
  describeRoute({
    description: 'Get list of supported attributes types',
    operationId: 'AttributeTypeList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({ attribute_type: z.array(z.string()).exactOptional() })
                  .exactOptional(),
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
  (c) => { throw new Error('Not implemented') },
)
