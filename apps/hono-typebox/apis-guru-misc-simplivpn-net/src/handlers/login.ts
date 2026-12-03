import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UserLoginSchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  tbValidator('json', UserLoginSchema),
  (c) => { throw new Error('Not implemented') },
)
