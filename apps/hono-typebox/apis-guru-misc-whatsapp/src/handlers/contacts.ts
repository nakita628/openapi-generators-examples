import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CheckContactRequestBodySchema } from '../components'

export const contactsHandler = new Hono().post(
  '/contacts',
  tbValidator('json', CheckContactRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
