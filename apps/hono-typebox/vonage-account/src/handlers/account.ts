import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AccountSettingsRequestSchema,
  RegisterEmailRequestSchema,
  TopupRequestSchema,
} from '../components'

export const accountHandler = new Hono()
  .get(
    '/account/get-balance',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.String({ examples: ['abcd1234'] }),
        api_secret: Type.String({ examples: ['ABCDEFGH01234abc'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/register-sender',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.String({ examples: ['abcd1234'] }),
        api_secret: Type.String({ examples: ['ABCDEFGH01234abc'] }),
      }),
    ),
    tbValidator('json', RegisterEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/settings',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.String({ examples: ['abcd1234'] }),
        api_secret: Type.String({ examples: ['ABCDEFGH01234abc'] }),
      }),
    ),
    tbValidator('form', AccountSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/top-up',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.String({ examples: ['abcd1234'] }),
        api_secret: Type.String({ examples: ['ABCDEFGH01234abc'] }),
      }),
    ),
    tbValidator('form', TopupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
