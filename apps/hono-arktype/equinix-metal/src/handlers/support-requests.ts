import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SupportRequestInputSchema } from '../components'

export const supportRequestsHandler = new Hono().post(
  '/support-requests',
  sValidator('json', SupportRequestInputSchema),
  (c) => { throw new Error('Not implemented') },
)
