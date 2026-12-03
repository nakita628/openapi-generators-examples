import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dexIdsHandler = new Hono()
  .get('/dex-ids', (c) => { throw new Error('Not implemented') })
  .get('/dex-ids/:dexId', tbValidator('param', Type.Object({ dexId: Type.String() })), (c) => { throw new Error('Not implemented') })
