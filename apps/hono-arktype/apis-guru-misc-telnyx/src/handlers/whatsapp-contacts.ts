import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CheckContactRequestBodySchema } from '../components'

export const whatsappContactsHandler = new Hono().post(
  '/whatsapp_contacts',
  sValidator('json', CheckContactRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
