import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SendSMSRequestSchema } from '../components'

export const sendHandler = new Hono().post(
  '/send',
  sValidator('header', z.object({ 'content-type': z.string(), accept: z.string() })),
  sValidator('json', SendSMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
