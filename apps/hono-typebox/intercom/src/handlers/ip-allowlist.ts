import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IpAllowlistSchema, IntercomVersionSchema } from '../components'

export const ipAllowlistHandler = new Hono()
  .get(
    '/ip_allowlist',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ip_allowlist',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', IpAllowlistSchema),
    (c) => { throw new Error('Not implemented') },
  )
