import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BulkSMSRequestSchema } from '../components'

export const sendbatchHandler = new Hono().post(
  '/sendbatch',
  sValidator('header', z.object({ 'content-type': z.string(), accept: z.string() })),
  sValidator('json', BulkSMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
