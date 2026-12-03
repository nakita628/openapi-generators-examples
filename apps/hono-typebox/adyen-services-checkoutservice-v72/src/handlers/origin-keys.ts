import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UtilityRequestSchema } from '../components'

export const originKeysHandler = new Hono().post(
  '/originKeys',
  tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
  tbValidator('json', UtilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
