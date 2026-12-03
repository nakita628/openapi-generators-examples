import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AccountCredentialsSchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  sValidator('json', AccountCredentialsSchema),
  (c) => { throw new Error('Not implemented') },
)
