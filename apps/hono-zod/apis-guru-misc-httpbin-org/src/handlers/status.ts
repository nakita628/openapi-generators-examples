import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statusHandler = new Hono()
  .get('/status/:codes', sValidator('param', z.object({ codes: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/status/:codes', sValidator('param', z.object({ codes: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/status/:codes', sValidator('param', z.object({ codes: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/status/:codes', sValidator('param', z.object({ codes: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch('/status/:codes', sValidator('param', z.object({ codes: z.string() })), (c) => { throw new Error('Not implemented') })
  .on('TRACE', '/status/:codes', sValidator('param', z.object({ codes: z.string() })), (c) => { throw new Error('Not implemented') })
