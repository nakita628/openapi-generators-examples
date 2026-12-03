import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { LoginRequestSchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  sValidator('json', LoginRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
