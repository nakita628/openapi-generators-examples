import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TwilioMessageRequestSchema } from '../components'

export const twilioHandler = new Hono()
  .get(
    '/twilio',
    sValidator('query', type({ to: 'string', 'message?': 'string', 'base64_message?': 'string' })),
    sValidator('header', type({ 'authorization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/twilio',
    sValidator('header', type({ 'authorization?': 'string' })),
    sValidator('json', TwilioMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
