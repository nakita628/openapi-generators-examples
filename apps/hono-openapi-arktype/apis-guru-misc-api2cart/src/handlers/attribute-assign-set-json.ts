import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const attributeAssignSetJsonHandler = new Hono().post(
  '/attribute.assign.set.json',
  describeRoute({
    description: 'Assign attribute to the attribute set',
    operationId: 'AttributeAssignSet',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'assigned?': 'string' }),
                'return_code?': 'number.integer',
                'return_message?': 'string',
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
  validator('query', type({ id: 'string', 'group_id?': 'string', attribute_set_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
