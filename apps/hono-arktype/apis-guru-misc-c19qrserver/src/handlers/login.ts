import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const loginHandler = new Hono().post(
  '/login',
  sValidator(
    'json',
    type({ 'email?': 'string', 'password?': 'string', 'source?': "'iOS' | 'android' | 'web'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
