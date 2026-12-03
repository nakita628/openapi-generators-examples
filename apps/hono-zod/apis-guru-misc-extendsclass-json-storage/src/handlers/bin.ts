import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const binHandler = new Hono()
  .post('/bin', (c) => { throw new Error('Not implemented') })
  .get('/bin/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/bin/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/bin/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch('/bin/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
