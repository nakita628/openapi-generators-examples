import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const infoHandler = new Hono()
  .get('/info', (c) => { throw new Error('Not implemented') })
  .get('/info/:entry', sValidator('param', z.object({ entry: z.string() })), (c) => { throw new Error('Not implemented') })
