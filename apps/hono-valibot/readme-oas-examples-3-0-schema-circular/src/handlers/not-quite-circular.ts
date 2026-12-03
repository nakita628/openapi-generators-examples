import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ZoneRulesSchema } from '../components'

export const notQuiteCircularHandler = new Hono().post(
  '/not-quite-circular',
  sValidator('json', v.partial(v.object({ rules: ZoneRulesSchema }))),
  (c) => { throw new Error('Not implemented') },
)
