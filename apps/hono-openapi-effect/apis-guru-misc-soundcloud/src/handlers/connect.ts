import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { FoundHtmlResponse, UnauthorizedResponse } from '../components'

export const connectHandler = new Hono().get(
  '/connect',
  describeRoute({
    description:
      '<h3>Security Advice</h3>\n* Using the [implicit OAuth authorization flow](https://tools.ietf.org/html/draft-ietf-oauth-security-topics-16#section-2.1.2) (`response_type=token`)  is **not recommended**. It can suffer from access token leakage and access token replay attacks. Use `response_type=code` instead.\n* Use the `state` parameter for [CSRF protection](https://tools.ietf.org/html/draft-ietf-oauth-security-topics-16#section-4.7). Pass a sufficient  random nonce here and verify this nonce again after retrieving the token.\n',
    responses: { '302': FoundHtmlResponse, '401': UnauthorizedResponse },
    security: [{ AuthHeader: [], ClientId: [] }],
    summary:
      'The OAuth2 authorization endpoint. Your app redirects a user to this endpoint, allowing them to delegate access to their account.',
    tags: ['oauth'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client_id: Schema.String,
        redirect_uri: Schema.String,
        response_type: Schema.Literals(['code', 'token', 'code_and_token']),
        scope: Schema.String,
        state: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
