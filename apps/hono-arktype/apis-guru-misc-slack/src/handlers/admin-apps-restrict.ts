import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminAppsRestrictHandler = new Hono().post(
  '/admin.apps.restrict',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'app_id?': type('string').describe('The id of the app to restrict.'),
      'request_id?': type('string').describe('The id of the request to restrict.'),
      'team_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
