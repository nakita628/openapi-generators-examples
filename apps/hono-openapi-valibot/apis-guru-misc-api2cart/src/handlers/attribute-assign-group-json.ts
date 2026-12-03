import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const attributeAssignGroupJsonHandler = new Hono().post(
  '/attribute.assign.group.json',
  describeRoute({
    description: 'Assign attribute to the group',
    operationId: 'AttributeAssignGroup',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ assigned: v.string() })),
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
  validator(
    'query',
    v.object({ id: v.string(), group_id: v.string(), attribute_set_id: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
