import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BulkSMSRequestSchema } from '../components'

export const sendbatchHandler = new Hono().post(
  '/sendbatch',
  sValidator('header', v.object({ 'content-type': v.string(), accept: v.string() })),
  sValidator('json', BulkSMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
