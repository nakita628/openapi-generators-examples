import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const attributeUnassignSetJsonHandler = new Hono().post(
  '/attribute.unassign.set.json',
  describeRoute({
    description: 'Unassign attribute from attribute set',
    operationId: 'AttributeUnassignSet',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ unassigned: v.string() })),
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
  validator('query', v.object({ id: v.string(), attribute_set_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
