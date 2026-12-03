import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const devFetchApiKeyHandler = new Hono().post(
  '/dev_fetch_api_key',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        username: Schema.String.annotate({
          description: 'The email address for the user that owns the API key.\n',
          jsonSchemaExamples: ['iago@zulip.com'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
