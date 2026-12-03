import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userdataHandler = new Hono().post(
  '/userdata/validate',
  sValidator('query', type({ 'userdata?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
