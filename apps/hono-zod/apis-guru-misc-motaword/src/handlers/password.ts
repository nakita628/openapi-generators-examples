import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PasswordUpdateContentSchema } from '../components'

export const passwordHandler = new Hono().post(
  '/password',
  sValidator('json', PasswordUpdateContentSchema),
  (c) => { throw new Error('Not implemented') },
)
