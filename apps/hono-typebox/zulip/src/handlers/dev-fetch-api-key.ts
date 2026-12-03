import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const devFetchApiKeyHandler = new Hono().post(
  '/dev_fetch_api_key',
  tbValidator(
    'form',
    Type.Object({
      username: Type.String({
        description: 'The email address for the user that owns the API key.\n',
        examples: ['iago@zulip.com'],
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
