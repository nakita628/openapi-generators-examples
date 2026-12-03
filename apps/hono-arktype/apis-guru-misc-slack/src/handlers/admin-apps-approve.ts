import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminAppsApproveHandler = new Hono().post(
  '/admin.apps.approve',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'app_id?': type('string').describe('The id of the app to approve.'),
      'request_id?': type('string').describe('The id of the request to approve.'),
      'team_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
