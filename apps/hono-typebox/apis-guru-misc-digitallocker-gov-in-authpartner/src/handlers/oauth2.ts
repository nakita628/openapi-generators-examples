import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.Optional(Type.String()),
        response_type: Type.String(),
        redirect_uri: Type.String(),
        state: Type.String(),
        Code_challenge: Type.Optional(
          Type.Object(
            {
              parameter: Type.Optional(
                Type.Union([Type.Literal('Base64URL'), Type.Literal('SHA256')]),
              ),
            },
            { examples: ['base64_url_encode_without_padding(sha256(code_verifier))'] },
          ),
        ),
        Code_challenge_method: Type.Optional(
          Type.Object({ parameter: Type.Optional(Type.Literal('S256')) }),
        ),
        dl_flow: Type.Optional(Type.String()),
        Verified_mobile: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth2/1/code', tbValidator('json', DeviceAuthorizationCodeSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/1/file/upload',
    tbValidator(
      'header',
      Type.Object({ path: Type.Optional(Type.String()), hmac: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/1/file/:uri', tbValidator('param', Type.Object({ uri: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/issued', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/doctype', tbValidator('form', DocTypeSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/issuers', tbValidator('form', IssuerSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/parameters', tbValidator('form', SearchParametersSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/pulldocument', tbValidator('form', PullDocumentSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/1/revoke',
    tbValidator(
      'json',
      Type.Object({
        token: Type.String({ description: 'The token that needs to be revoked.' }),
        token_type_hint: Type.Optional(
          Type.Union([Type.Literal('refresh_token'), Type.Literal('access_token')], {
            description:
              'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/token',
    tbValidator(
      'json',
      Type.Object({
        'Get access token using authorization code': Type.Optional(AccessTokenSchema),
        'Get access token using device code and OTP': Type.Optional(DeviceAccessTokenSchema),
        'Get access token using refresh token': Type.Optional(RefreshTokenSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/1/user', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/xml/:uri', tbValidator('param', Type.Object({ uri: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/oauth2/2/files/issued', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/2/xml/eaadhaar', (c) => { throw new Error('Not implemented') })
