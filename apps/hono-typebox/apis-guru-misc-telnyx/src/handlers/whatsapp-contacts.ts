import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CheckContactRequestBodySchema } from '../components'

export const whatsappContactsHandler = new Hono().post(
  '/whatsapp_contacts',
  tbValidator('json', CheckContactRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
