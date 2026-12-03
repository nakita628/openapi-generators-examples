import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CardDetailsRequestSchema } from '../components'

export const cardDetailsHandler = new Hono().post(
  '/cardDetails',
  tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
  tbValidator('json', CardDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
