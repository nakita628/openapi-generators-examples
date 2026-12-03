import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OAuthAuthorizeRedirectResponseResponse } from '../components'

export const authorizeHandler = new Hono().get(
  '/authorize',
  describeRoute({
    summary: 'Redirects to an external OAuth provider. Usually for use as clickable links.',
    tags: ['oauth-client'],
    security: [{ APIKeyAuth: [] }],
    responses: { '302': OAuthAuthorizeRedirectResponseResponse },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        provider: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]+$/)),
        scopes: Schema.String.check(Schema.isPattern(/[^ ]+( +[^ ]+)*/)),
        invite_token: Schema.optionalKey(Schema.String),
        redirect_to: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
