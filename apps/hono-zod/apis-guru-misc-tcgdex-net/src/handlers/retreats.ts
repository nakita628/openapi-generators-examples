import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const retreatsHandler = new Hono()
  .get('/retreats', (c) => { throw new Error('Not implemented') })
  .get('/retreats/:retreat', sValidator('param', z.object({ retreat: z.string() })), (c) => { throw new Error('Not implemented') })
