import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmailTokenSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check/',
  sValidator('json', v.object({ token: EmailTokenSchema })),
  (c) => { throw new Error('Not implemented') },
)
