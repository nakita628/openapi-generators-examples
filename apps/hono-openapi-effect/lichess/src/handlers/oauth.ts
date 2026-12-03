import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const oauthHandler = new Hono().get(
  '/oauth',
  describeRoute({
    operationId: 'oauth',
    summary: 'Request authorization code',
    tags: ['OAuth'],
    security: [],
    description:
      'OAuth2 authorization endpoint.\nStart the OAuth2 Authorization Code Flow with PKCE by securely\ngenerating two random strings unique to each authorization\nrequest:\n\n* `code_verifier`\n* `state`\n\nStore these in session storage. Make sure not to reveal `code_verifier`\nto eavesdroppers. Do not show it in URLs, do not abuse `state` to store\nit, do not send it over insecure connections. However it is fine if\nthe user themselves can extract `code_verifier`, which will always be\npossible for fully client-side apps.\nThen send the user to this endpoint. They will be prompted to grant\nauthorization and then be redirected back to the given `redirect_uri`.\nIf the authorization failed, the following query string parameters will\nbe appended to the redirection:\n\n* `error`, in particular with value `access_denied` if the user\n   cancelled authorization\n* `error_description` to aid debugging\n* `state`, exactly as passed in the `state` parameter\n\nIf the authorization succeeded, the following query string parameters\nwill be appended to the redirection:\n\n* `code`, containing a fresh short-lived authorization code\n* `state`, exactly as passed in the `state` parameter\n\nNext, to defend against cross site request forgery, check that the\nreturned `state` matches the `state` you originally generated.\n\nFinally, continue by using the authorization code to\n[obtain an access token](#tag/oauth/POST/api/token).\n',
    responses: { '200': { description: 'Authorization prompt will be displayed to the user.' } },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        response_type: Schema.Literal('code'),
        client_id: Schema.String,
        redirect_uri: Schema.String,
        code_challenge_method: Schema.Literal('S256'),
        code_challenge: Schema.String,
        scope: Schema.optionalKey(Schema.String),
        username: Schema.optionalKey(Schema.String),
        state: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
