import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  describeRoute({
    operationId: 'createUser',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                active: 'boolean',
                message: 'string',
                success: 'boolean',
                'user_id?': 'number.integer',
                '+': 'reject',
              }),
            ),
          },
        },
        description: 'user created',
      },
    },
    summary: 'Creates a user',
    tags: ['Users'],
  }),
  validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  validator(
    'json',
    type({
      'active?': type('boolean').describe(
        'This param requires an api key in the request header\nor it will be ignored',
      ),
      'approved?': 'boolean',
      email: 'string',
      'external_ids?': type({}),
      name: 'string',
      password: 'string',
      'user_fields[1]?': 'boolean',
      username: 'string',
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
