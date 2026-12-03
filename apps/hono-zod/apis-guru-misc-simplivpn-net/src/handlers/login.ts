import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UserLoginSchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  sValidator('json', UserLoginSchema),
  (c) => { throw new Error('Not implemented') },
)
