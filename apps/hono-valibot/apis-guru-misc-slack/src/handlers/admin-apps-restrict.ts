import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminAppsRestrictHandler = new Hono().post(
  '/admin.apps.restrict',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.partial(
      v.object({
        app_id: v.pipe(v.string(), v.description('The id of the app to restrict.')),
        request_id: v.pipe(v.string(), v.description('The id of the request to restrict.')),
        team_id: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
