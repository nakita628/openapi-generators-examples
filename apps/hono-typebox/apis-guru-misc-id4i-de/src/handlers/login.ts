import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AccountCredentialsSchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  tbValidator('json', AccountCredentialsSchema),
  (c) => { throw new Error('Not implemented') },
)
