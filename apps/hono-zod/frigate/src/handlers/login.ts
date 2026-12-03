import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AppPostLoginBodySchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  sValidator('json', AppPostLoginBodySchema),
  (c) => { throw new Error('Not implemented') },
)
