import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessTokenResponseSchemaSchema,
  RateLimitResponseResponse,
  AccessRefreshTokenRedirectResponseResponse,
} from '../components'

export const verifyHandler = new Hono()
  .get(
    '/verify',
    describeRoute({
      summary:
        'Authenticate by verifying the possession of a one-time token. Usually for use as clickable links.',
      tags: ['auth'],
      security: [{ APIKeyAuth: [] }],
      responses: { '302': AccessRefreshTokenRedirectResponseResponse },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          type: Schema.Literals(['signup', 'invite', 'recovery', 'magiclink', 'email_change']),
          redirect_to: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify',
    describeRoute({
      summary: 'Authenticate by verifying the possession of a one-time token.',
      tags: ['auth'],
      security: [{ APIKeyAuth: [] }],
      responses: {
        '200': {
          description: 'An access and refresh token.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessTokenResponseSchemaSchema)),
            },
          },
        },
        '429': RateLimitResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals([
              'signup',
              'recovery',
              'invite',
              'magiclink',
              'email_change',
              'sms',
              'phone_change',
            ]),
          ),
          token: Schema.optionalKey(Schema.String),
          token_hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Applicable only if `type` is with regards to an email address.\n',
            }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Applicable only if `type` is with regards to an phone number.\n',
            }),
          ),
          redirect_to: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
