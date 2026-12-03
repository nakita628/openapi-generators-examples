import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const devFetchApiKeyHandler = new Hono().post(
  '/dev_fetch_api_key',
  sValidator(
    'form',
    type({
      username: type('string').describe('The email address for the user that owns the API key.\n'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
