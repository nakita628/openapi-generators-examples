import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminAppsRestrictHandler = new Hono().post(
  '/admin.apps.restrict',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      app_id: z.string().meta({ description: 'The id of the app to restrict.' }).exactOptional(),
      request_id: z
        .string()
        .meta({ description: 'The id of the request to restrict.' })
        .exactOptional(),
      team_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
