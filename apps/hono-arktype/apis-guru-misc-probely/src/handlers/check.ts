import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmailTokenSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check/',
  sValidator('json', type({ token: EmailTokenSchema })),
  (c) => { throw new Error('Not implemented') },
)
