import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authHandler = new Hono().post(
  '/auth/oauth/token',
  sValidator(
    'form',
    z.object({
      client_id: z.string().meta({ description: "Your app's client_id. Get from API dashboard." }),
      client_secret: z
        .string()
        .meta({ description: "Your app's client_secret. Get from API dashboard." }),
      grant_type: z.string().default('client_credentials').meta({ description: 'Grant Type.' }),
      scope: z
        .string()
        .default('verse chapter')
        .meta({ description: 'The resources that you would like to access.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
