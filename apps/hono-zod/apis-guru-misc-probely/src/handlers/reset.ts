import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UsernameSchema } from '../components'

export const resetHandler = new Hono().post(
  '/reset/',
  sValidator('json', z.object({ email: UsernameSchema })),
  (c) => { throw new Error('Not implemented') },
)
