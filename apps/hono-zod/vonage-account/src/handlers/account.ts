import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        api_key: z.string().meta({ examples: ['abcd1234'] }),
        api_secret: z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/register-sender',
    sValidator(
      'query',
      z.object({
        api_key: z.string().meta({ examples: ['abcd1234'] }),
        api_secret: z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
      }),
    ),
    sValidator('json', RegisterEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/settings',
    sValidator(
      'query',
      z.object({
        api_key: z.string().meta({ examples: ['abcd1234'] }),
        api_secret: z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
      }),
    ),
    sValidator('form', AccountSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/top-up',
    sValidator(
      'query',
      z.object({
        api_key: z.string().meta({ examples: ['abcd1234'] }),
        api_secret: z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
      }),
    ),
    sValidator('form', TopupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
