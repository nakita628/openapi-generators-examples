import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SupportRequestInputSchema } from '../components'

export const supportRequestsHandler = new Hono().post(
  '/support-requests',
  tbValidator('json', SupportRequestInputSchema),
  (c) => { throw new Error('Not implemented') },
)
