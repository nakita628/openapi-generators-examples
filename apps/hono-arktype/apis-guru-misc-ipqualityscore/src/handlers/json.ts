import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const jsonHandler = new Hono()
  .get(
    '/json/email/:YOUR_API_KEY_HERE/:USER_EMAIL_HERE',
    sValidator('param', type({ YOUR_API_KEY_HERE: 'string', USER_EMAIL_HERE: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/json/phone/:YOUR_API_KEY_HERE/:USER_PHONE_HERE',
    sValidator('param', type({ YOUR_API_KEY_HERE: 'string', USER_PHONE_HERE: 'string' })),
    sValidator('query', type({ 'country?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/json/url/:YOUR_API_KEY_HERE/:URL_HERE',
    sValidator('param', type({ YOUR_API_KEY_HERE: 'string', URL_HERE: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
