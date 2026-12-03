import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono().post(
  '/oauth/access_token',
  sValidator(
    'json',
    v.union([
      v.intersect([
        v.object({
          password: v.pipe(v.string(), v.description('')),
          username: v.pipe(v.string(), v.description('')),
        }),
        v.object({
          client_id: v.pipe(v.string(), v.description('Id and secret provided by FDC')),
          client_secret: v.string(),
          grant_type: v.pipe(
            v.picklist(['password', 'refresh_token']),
            v.description("Indicates how you're authenticating your request"),
          ),
          scope: v.pipe(
            v.optional(v.literal('oms'), 'oms'),
            v.description('Currently limited to Order Management System'),
          ),
        }),
      ]),
      v.intersect([
        v.object({
          refresh_token: v.pipe(
            v.string(),
            v.description(
              'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
            ),
          ),
        }),
        v.lazy(
          () => Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1,
        ),
      ]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
