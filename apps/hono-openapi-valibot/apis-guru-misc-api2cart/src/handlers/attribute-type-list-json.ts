import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(v.object({ attribute_type: v.array(v.string()) })),
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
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
