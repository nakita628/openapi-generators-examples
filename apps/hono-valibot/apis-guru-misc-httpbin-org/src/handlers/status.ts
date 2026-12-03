import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statusHandler = new Hono()
  .get('/status/:codes', sValidator('param', v.object({ codes: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/status/:codes', sValidator('param', v.object({ codes: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/status/:codes', sValidator('param', v.object({ codes: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/status/:codes', sValidator('param', v.object({ codes: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch('/status/:codes', sValidator('param', v.object({ codes: v.string() })), (c) => { throw new Error('Not implemented') })
  .on('TRACE', '/status/:codes', sValidator('param', v.object({ codes: v.string() })), (c) => { throw new Error('Not implemented') })
