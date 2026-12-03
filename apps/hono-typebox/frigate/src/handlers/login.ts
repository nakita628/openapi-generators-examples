import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AppPostLoginBodySchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  tbValidator('json', AppPostLoginBodySchema),
  (c) => { throw new Error('Not implemented') },
)
