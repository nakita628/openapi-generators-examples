import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PasswordUpdateContentSchema } from '../components'

export const passwordHandler = new Hono().post(
  '/password',
  tbValidator('json', PasswordUpdateContentSchema),
  (c) => { throw new Error('Not implemented') },
)
