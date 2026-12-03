import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dexIdsHandler = new Hono()
  .get('/dex-ids', (c) => { throw new Error('Not implemented') })
  .get('/dex-ids/:dexId', sValidator('param', type({ dexId: 'string' })), (c) => { throw new Error('Not implemented') })
