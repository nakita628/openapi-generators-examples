import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const devFetchApiKeyHandler = new Hono().post(
  '/dev_fetch_api_key',
  sValidator(
    'form',
    z.object({
      username: z
        .string()
        .meta({
          description: 'The email address for the user that owns the API key.\n',
          examples: ['iago@zulip.com'],
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
