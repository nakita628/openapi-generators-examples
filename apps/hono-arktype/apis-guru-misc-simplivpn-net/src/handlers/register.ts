import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RegisterSchema } from '../components'

export const registerHandler = new Hono().post(
  '/register',
  sValidator('json', RegisterSchema),
  (c) => { throw new Error('Not implemented') },
)
