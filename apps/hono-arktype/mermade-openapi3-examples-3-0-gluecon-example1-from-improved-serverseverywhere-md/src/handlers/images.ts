import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const imagesHandler = new Hono()
  .get('/images/:filename', sValidator('param', type({ filename: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/images/:filename', sValidator('param', type({ filename: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/images/:filename', sValidator('param', type({ filename: 'string' })), (c) => { throw new Error('Not implemented') })
