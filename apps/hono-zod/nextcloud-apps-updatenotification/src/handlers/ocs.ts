import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/updatenotification/api/:apiVersion/applist/:newVersion',
    sValidator(
      'param',
      z.object({ apiVersion: z.literal('v1').default('v1'), newVersion: z.string() }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/updatenotification/api/:apiVersion/changelog/:appId',
    sValidator('param', z.object({ apiVersion: z.literal('v1').default('v1'), appId: z.string() })),
    sValidator('query', z.object({ version: z.string().nullable().default(null).exactOptional() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
