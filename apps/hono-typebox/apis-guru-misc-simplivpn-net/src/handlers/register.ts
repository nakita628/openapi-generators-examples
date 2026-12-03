import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RegisterSchema } from '../components'

export const registerHandler = new Hono().post(
  '/register',
  tbValidator('json', RegisterSchema),
  (c) => { throw new Error('Not implemented') },
)
