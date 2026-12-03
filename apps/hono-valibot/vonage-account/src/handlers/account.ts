import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AccountSettingsRequestSchema,
  RegisterEmailRequestSchema,
  TopupRequestSchema,
} from '../components'

export const accountHandler = new Hono()
  .get(
    '/account/get-balance',
    sValidator(
      'query',
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/register-sender',
    sValidator(
      'query',
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
      }),
    ),
    sValidator('json', RegisterEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/settings',
    sValidator(
      'query',
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
      }),
    ),
    sValidator('form', AccountSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/top-up',
    sValidator(
      'query',
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
      }),
    ),
    sValidator('form', TopupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
