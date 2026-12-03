import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AcceptDeviceUserCodeRequestSchema,
  AcceptOAuth2ConsentRequestSchema,
  AcceptOAuth2LoginRequestSchema,
  CreateJsonWebKeySetSchema,
  JsonPatchDocumentSchema,
  JsonWebKeySchema,
  JsonWebKeySetSchema,
  OAuth2ClientSchema,
  OAuth2ClientTokenLifespansSchema,
  RejectOAuth2RequestSchema,
  TrustOAuth2JwtGrantIssuerSchema,
} from '../components'

export const adminHandler = new Hono()
  .get(
    '/admin/clients',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
          client_name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/clients',
    sValidator('json', Schema.toStandardSchemaV1(OAuth2ClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/clients/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/clients/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OAuth2ClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/clients/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/clients/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(JsonPatchDocumentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/clients/:id/lifespans',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OAuth2ClientTokenLifespansSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/clients/:id/secrets/rotate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/clients/:id/secrets/rotate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/keys/:set',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/keys/:set',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(JsonWebKeySetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/keys/:set',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateJsonWebKeySetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/keys/:set',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/keys/:set/:kid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String, kid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/keys/:set/:kid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String, kid: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JsonWebKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/keys/:set/:kid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String, kid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/consent',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ consent_challenge: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/consent/accept',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ consent_challenge: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AcceptOAuth2ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/consent/reject',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ consent_challenge: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RejectOAuth2RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/device/accept',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ device_challenge: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AcceptDeviceUserCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/login',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ login_challenge: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/login/accept',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ login_challenge: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AcceptOAuth2LoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/login/reject',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ login_challenge: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RejectOAuth2RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/logout',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ logout_challenge: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/logout/accept',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ logout_challenge: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/logout/reject',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ logout_challenge: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/sessions/consent',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(500n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
          subject: Schema.String,
          login_session_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/auth/sessions/consent',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.optionalKey(Schema.String),
          client: Schema.optionalKey(Schema.String),
          consent_request_id: Schema.optionalKey(Schema.String),
          all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/auth/sessions/login',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.optionalKey(Schema.String),
          sid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth2/introspect',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional, space separated list of required scopes. If the access token was not granted one of the\nscopes, the result of active will be false.',
            }),
          ),
          token: Schema.String.annotate({
            description:
              'The string value of the token. For access tokens, this\nis the "access_token" value returned from the token endpoint\ndefined in OAuth 2.0. For refresh tokens, this is the "refresh_token"\nvalue returned.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/tokens',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/trust/grants/jwt-bearer/issuers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
          issuer: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/trust/grants/jwt-bearer/issuers',
    sValidator('json', Schema.toStandardSchemaV1(TrustOAuth2JwtGrantIssuerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/trust/grants/jwt-bearer/issuers/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/trust/grants/jwt-bearer/issuers/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
