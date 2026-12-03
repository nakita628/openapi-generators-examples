import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IpAllowlistSchema, IntercomVersionSchema } from '../components'

export const ipAllowlistHandler = new Hono()
  .get(
    '/ip_allowlist',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ip_allowlist',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', IpAllowlistSchema),
    (c) => { throw new Error('Not implemented') },
  )
