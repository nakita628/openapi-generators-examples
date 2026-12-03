import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authHandler = new Hono().post(
  '/auth/oauth/token',
  sValidator(
    'form',
    type({
      client_id: type('string').describe("Your app's client_id. Get from API dashboard."),
      client_secret: type('string').describe("Your app's client_secret. Get from API dashboard."),
      grant_type: type('string').describe('Grant Type.'),
      scope: type('string').describe('The resources that you would like to access.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
