import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const imagesHandler = new Hono()
  .get('/images/:filename', sValidator('param', v.object({ filename: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/images/:filename', sValidator('param', v.object({ filename: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/images/:filename', sValidator('param', v.object({ filename: v.string() })), (c) => { throw new Error('Not implemented') })
