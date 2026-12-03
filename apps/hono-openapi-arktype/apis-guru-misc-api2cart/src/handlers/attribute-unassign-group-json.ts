import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'result?': type({ 'unassigned?': 'string' }),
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
  validator('query', type({ id: 'string', group_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
