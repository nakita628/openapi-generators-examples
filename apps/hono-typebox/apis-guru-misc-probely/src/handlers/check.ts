import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmailTokenSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check/',
  tbValidator('json', Type.Object({ token: EmailTokenSchema })),
  (c) => { throw new Error('Not implemented') },
)
