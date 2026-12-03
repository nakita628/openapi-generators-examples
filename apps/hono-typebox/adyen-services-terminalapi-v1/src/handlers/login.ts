import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { LoginRequestSchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  tbValidator('json', LoginRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
