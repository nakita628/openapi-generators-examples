import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IpAllowlistSchema, IntercomVersionSchema } from '../components'

export const ipAllowlistHandler = new Hono()
  .get(
    '/ip_allowlist',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ip_allowlist',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', IpAllowlistSchema),
    (c) => { throw new Error('Not implemented') },
  )
