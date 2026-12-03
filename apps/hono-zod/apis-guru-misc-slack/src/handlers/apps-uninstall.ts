import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const appsUninstallHandler = new Hono().get(
  '/apps.uninstall',
  sValidator(
    'query',
    z.object({
      token: z.string().exactOptional(),
      client_id: z.string().exactOptional(),
      client_secret: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
