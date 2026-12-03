import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ApplePaySessionRequestSchema } from '../components'

export const applePayHandler = new Hono().post(
  '/applePay/sessions',
  tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
  tbValidator('json', ApplePaySessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
