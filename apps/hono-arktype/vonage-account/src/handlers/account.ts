import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AccountSettingsRequestSchema,
  RegisterEmailRequestSchema,
  TopupRequestSchema,
} from '../components'

export const accountHandler = new Hono()
  .get(
    '/account/get-balance',
    sValidator('query', type({ api_key: 'string', api_secret: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/register-sender',
    sValidator('query', type({ api_key: 'string', api_secret: 'string' })),
    sValidator('json', RegisterEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/settings',
    sValidator('query', type({ api_key: 'string', api_secret: 'string' })),
    sValidator('form', AccountSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/top-up',
    sValidator('query', type({ api_key: 'string', api_secret: 'string' })),
    sValidator('form', TopupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
