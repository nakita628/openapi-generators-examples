import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmailTokenSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check/',
  sValidator('json', z.object({ token: EmailTokenSchema })),
  (c) => { throw new Error('Not implemented') },
)
