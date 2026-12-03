import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const appsUHandler = new Hono()
  .get(
    '/apps_u/guest_entry_by_custom_path/:custom_path',
    sValidator('param', z.object({ custom_path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps_u/public_app_by_custom_path/:custom_path',
    sValidator('param', z.object({ custom_path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps_u/embed_token_by_custom_path/:custom_path',
    sValidator('param', z.object({ custom_path: z.string() })),
    sValidator('query', z.object({ sdk_consent: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
