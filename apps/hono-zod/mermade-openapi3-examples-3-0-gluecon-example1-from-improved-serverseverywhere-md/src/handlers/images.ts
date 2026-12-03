import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const imagesHandler = new Hono()
  .get('/images/:filename', sValidator('param', z.object({ filename: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/images/:filename', sValidator('param', z.object({ filename: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/images/:filename', sValidator('param', z.object({ filename: z.string() })), (c) => { throw new Error('Not implemented') })
