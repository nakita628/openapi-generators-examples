import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UtilityRequestSchema } from '../components'

export const originKeysHandler = new Hono().post(
  '/originKeys',
  sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
  sValidator('json', UtilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
