import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getareacodefromnumberHandler = new Hono().get(
  '/getareacodefromnumber',
  sValidator('query', type({ license: 'string', number: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
