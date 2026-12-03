import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono().post(
  '/oauth/access_token',
  tbValidator(
    'json',
    Type.Union([
      Type.Intersect([
        Type.Object({
          password: Type.String({ description: '' }),
          username: Type.String({ description: '' }),
        }),
        Type.Object({
          client_id: Type.String({ description: 'Id and secret provided by FDC' }),
          client_secret: Type.String(),
          grant_type: Type.Union([Type.Literal('password'), Type.Literal('refresh_token')], {
            description: "Indicates how you're authenticating your request",
          }),
          scope: Type.Optional(
            Type.Literal('oms', {
              description: 'Currently limited to Order Management System',
              default: 'oms',
            }),
          ),
        }),
      ]),
      Type.Intersect([
        Type.Object({
          refresh_token: Type.String({
            description:
              'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
          }),
        }),
        Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1,
      ]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
