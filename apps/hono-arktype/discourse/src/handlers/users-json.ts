import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  sValidator(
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
