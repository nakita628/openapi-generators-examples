import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccountNameSchema,
  BadRequestResponse,
  ResourceNotFoundResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const authnOidcHandler = new Hono().post(
  '/authn-oidc/:service_id/:account/authenticate',
  describeRoute({
    description:
      'Use the OIDC Authenticator to leverage the identity layer\nprovided by OIDC to authenticate with Conjur.\n\nFor more information see [the documentation](https://docs.conjur.org/Latest/en/Content/OIDC/OIDC.htm).\n',
    operationId: 'getAccessTokenViaOIDC',
    responses: {
      '200': { $ref: '#/paths/~1authn~1{account}~1{login}~1authenticate/post/responses/200' },
      '400': BadRequestResponse,
      '401': UnauthorizedErrorResponse,
      '404': ResourceNotFoundResponse,
    },
    security: [],
    summary:
      'Gets a short-lived access token for applications using OpenID\nConnect (OIDC) to access the Conjur API.\n',
    tags: ['authentication'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ service_id: Schema.String, account: AccountNameSchema }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-request-id': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
        ),
      }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({ id_token: Schema.optionalKey(Schema.String) }).annotate({
        description: 'OpenID Connect ID token',
        jsonSchemaExamples: [{ id_token: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
