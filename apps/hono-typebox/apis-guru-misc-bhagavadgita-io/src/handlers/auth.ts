import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authHandler = new Hono().post(
  '/auth/oauth/token',
  tbValidator(
    'form',
    Type.Object({
      client_id: Type.String({ description: "Your app's client_id. Get from API dashboard." }),
      client_secret: Type.String({
        description: "Your app's client_secret. Get from API dashboard.",
      }),
      grant_type: Type.Optional(
        Type.String({ description: 'Grant Type.', default: 'client_credentials' }),
      ),
      scope: Type.Optional(
        Type.String({
          description: 'The resources that you would like to access.',
          default: 'verse chapter',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
