import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CheckContactRequestBodySchema } from '../components'

export const contactsHandler = new Hono().post(
  '/contacts',
  sValidator('json', CheckContactRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
