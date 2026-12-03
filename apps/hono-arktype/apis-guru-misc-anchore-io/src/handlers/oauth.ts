import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  sValidator(
    'form',
    type({
      'client_id?': type('string').describe('The type of client used for the OAuth token'),
      'grant_type?': type('string').describe('OAuth Grant type for token'),
      'password?': type('string').describe('Password for corresponding user'),
      'username?': type('string').describe('User to assign OAuth token to'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
