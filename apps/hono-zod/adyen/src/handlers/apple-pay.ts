import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApplePaySessionRequestSchema } from '../components'

export const applePayHandler = new Hono().post(
  '/applePay/sessions',
  sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
  sValidator('json', ApplePaySessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
