import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminAppsApproveHandler = new Hono().post(
  '/admin.apps.approve',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.partial(
      v.object({
        app_id: v.pipe(v.string(), v.description('The id of the app to approve.')),
        request_id: v.pipe(v.string(), v.description('The id of the request to approve.')),
        team_id: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
