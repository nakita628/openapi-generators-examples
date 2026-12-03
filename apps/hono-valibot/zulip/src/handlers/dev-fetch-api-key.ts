import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const devFetchApiKeyHandler = new Hono().post(
  '/dev_fetch_api_key',
  sValidator(
    'form',
    v.object({
      username: v.pipe(
        v.string(),
        v.description('The email address for the user that owns the API key.\n'),
        v.metadata({ examples: ['iago@zulip.com'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
