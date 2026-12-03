import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const retreatsHandler = new Hono()
  .get('/retreats', (c) => { throw new Error('Not implemented') })
  .get('/retreats/:retreat', sValidator('param', v.object({ retreat: v.string() })), (c) => { throw new Error('Not implemented') })
