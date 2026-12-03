import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono().post(
  '/oauth/access_token',
  sValidator(
    'json',
    z.xor([
      z.intersection(
        z.object({
          password: z.string().meta({ description: '' }),
          username: z.string().meta({ description: '' }),
        }),
        z.object({
          client_id: z.string().meta({ description: 'Id and secret provided by FDC' }),
          client_secret: z.string(),
          grant_type: z
            .enum(['password', 'refresh_token'])
            .meta({ description: "Indicates how you're authenticating your request" }),
          scope: z
            .literal('oms')
            .default('oms')
            .meta({ description: 'Currently limited to Order Management System' }),
        }),
      ),
      z.intersection(
        z.object({
          refresh_token: z
            .string()
            .meta({
              description:
                'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
            }),
        }),
        z.lazy(
          () => Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1,
        ),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
