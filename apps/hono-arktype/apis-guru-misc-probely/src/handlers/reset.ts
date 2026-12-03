import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UsernameSchema } from '../components'

export const resetHandler = new Hono().post(
  '/reset/',
  sValidator('json', type({ email: UsernameSchema })),
  (c) => { throw new Error('Not implemented') },
)
