import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getPadIdHandler = new Hono()
  .get('/getPadID', sValidator('query', z.object({ roID: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .post('/getPadID', sValidator('query', z.object({ roID: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
