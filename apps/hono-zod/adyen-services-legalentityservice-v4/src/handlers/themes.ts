import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const themesHandler = new Hono()
  .get('/themes', (c) => { throw new Error('Not implemented') })
  .get('/themes/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
