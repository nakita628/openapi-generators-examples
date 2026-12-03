import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UsernameSchema } from '../components'

export const resetHandler = new Hono().post(
  '/reset/',
  sValidator('json', v.object({ email: UsernameSchema })),
  (c) => { throw new Error('Not implemented') },
)
