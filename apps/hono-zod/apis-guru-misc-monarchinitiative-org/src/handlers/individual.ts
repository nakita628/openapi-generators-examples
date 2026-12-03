import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const individualHandler = new Hono()
  .get('/individual/pedigree/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/individual/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
