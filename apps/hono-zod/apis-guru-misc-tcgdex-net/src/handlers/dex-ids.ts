import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dexIdsHandler = new Hono()
  .get('/dex-ids', (c) => { throw new Error('Not implemented') })
  .get('/dex-ids/:dexId', sValidator('param', z.object({ dexId: z.string() })), (c) => { throw new Error('Not implemented') })
