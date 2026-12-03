import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminAppsApproveHandler = new Hono().post(
  '/admin.apps.approve',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      app_id: z.string().meta({ description: 'The id of the app to approve.' }).exactOptional(),
      request_id: z
        .string()
        .meta({ description: 'The id of the request to approve.' })
        .exactOptional(),
      team_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
