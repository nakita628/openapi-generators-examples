import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const configHandler = new Hono().get(
  '/config',
  sValidator('header', type({ 'authorization?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
