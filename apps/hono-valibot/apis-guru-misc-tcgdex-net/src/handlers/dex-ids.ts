import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dexIdsHandler = new Hono()
  .get('/dex-ids', (c) => { throw new Error('Not implemented') })
  .get('/dex-ids/:dexId', sValidator('param', v.object({ dexId: v.string() })), (c) => { throw new Error('Not implemented') })
