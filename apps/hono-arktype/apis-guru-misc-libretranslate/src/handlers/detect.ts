import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const detectHandler = new Hono().post(
  '/detect',
  sValidator('form', type('string')),
  (c) => { throw new Error('Not implemented') },
)
