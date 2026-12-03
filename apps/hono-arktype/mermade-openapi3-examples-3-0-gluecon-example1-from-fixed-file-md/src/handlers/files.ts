import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesHandler = new Hono().put(
  '/files/:filename',
  sValidator('param', type({ filename: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
