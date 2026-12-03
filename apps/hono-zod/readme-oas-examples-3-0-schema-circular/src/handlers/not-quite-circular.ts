import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ZoneRulesSchema } from '../components'

export const notQuiteCircularHandler = new Hono().post(
  '/not-quite-circular',
  sValidator('json', z.object({ rules: ZoneRulesSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
