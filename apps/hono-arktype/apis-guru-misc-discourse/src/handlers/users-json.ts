import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  sValidator(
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
