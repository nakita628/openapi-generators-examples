import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const makePdfHandler = new Hono().post(
  '/make-pdf',
  sValidator('json', type({ 'html?': 'string', key: 'string', 'url?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
