import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AccessTokenSchema,
  DeviceAccessTokenSchema,
  DeviceAuthorizationCodeSchema,
  DocTypeSchema,
  IssuerSchema,
  PullDocumentSchemaSchema,
  RefreshTokenSchema,
  SearchParametersSchema,
} from '../components'

export const oauth2Handler = new Hono()
  .get(
    '/oauth2/1/authorize',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          response_type: Schema.String,
          redirect_uri: Schema.String,
          state: Schema.String,
          Code_challenge: Schema.optionalKey(
            Schema.Struct({
              parameter: Schema.optionalKey(Schema.Literals(['Base64URL', 'SHA256'])),
            }).annotate({
              jsonSchemaExamples: ['base64_url_encode_without_padding(sha256(code_verifier))'],
            }),
          ),
          Code_challenge_method: Schema.optionalKey(
            Schema.Struct({ parameter: Schema.optionalKey(Schema.Literal('S256')) }),
          ),
          dl_flow: Schema.optionalKey(Schema.String),
          Verified_mobile: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/code',
    sValidator('json', Schema.toStandardSchemaV1(DeviceAuthorizationCodeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/file/upload',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.optionalKey(Schema.String),
          hmac: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/1/file/:uri',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/1/files/', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/issued', (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth2/1/files/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/pull/doctype',
    sValidator('form', Schema.toStandardSchemaV1(DocTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/pull/issuers',
    sValidator('form', Schema.toStandardSchemaV1(IssuerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/pull/parameters',
    sValidator('form', Schema.toStandardSchemaV1(SearchParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/pull/pulldocument',
    sValidator('form', Schema.toStandardSchemaV1(PullDocumentSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/revoke',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({ description: 'The token that needs to be revoked.' }),
          token_type_hint: Schema.optionalKey(
            Schema.Literals(['refresh_token', 'access_token']).annotate({
              description:
                'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/token',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'Get access token using authorization code': Schema.optionalKey(AccessTokenSchema),
          'Get access token using device code and OTP': Schema.optionalKey(DeviceAccessTokenSchema),
          'Get access token using refresh token': Schema.optionalKey(RefreshTokenSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/1/user', (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth2/1/xml/:uri',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/2/files/issued', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/2/xml/eaadhaar', (c) => { throw new Error('Not implemented') })
