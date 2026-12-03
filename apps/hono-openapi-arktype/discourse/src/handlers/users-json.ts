import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  describeRoute({
    summary: 'Creates a user',
    tags: ['Users'],
    operationId: 'createUser',
    responses: {
      '200': {
        description: 'user created',
        content: {
          'application/json': {
            schema: resolver(
              type({
                success: 'boolean',
                active: 'boolean',
                message: 'string',
                'user_id?': 'number.integer',
                '+': 'reject',
              }),
            ),
          },
        },
      },
    },
  }),
  validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  validator(
    'json',
    type({
      name: 'string',
      email: 'string',
      password: 'string',
      username: 'string',
      'active?': type('boolean').describe(
        'This param requires an admin api key in the request\nheader or it will be ignored',
      ),
      'approved?': 'boolean',
      'user_fields?': type({ '1?': 'boolean', '+': 'delete' }),
      'external_ids?': type({}),
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
