import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'client_id?': 'string',
        response_type: 'string',
        redirect_uri: 'string',
        state: 'string',
        'Code_challenge?': type({ 'parameter?': "'Base64URL' | 'SHA256'" }),
        'Code_challenge_method?': type({ 'parameter?': "'S256'" }),
        'dl_flow?': 'string',
        'Verified_mobile?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth2/1/code', sValidator('json', DeviceAuthorizationCodeSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/1/file/upload',
    sValidator('header', type({ 'path?': 'string', 'hmac?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/1/file/:uri', sValidator('param', type({ uri: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/issued', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/doctype', sValidator('form', DocTypeSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/issuers', sValidator('form', IssuerSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/parameters', sValidator('form', SearchParametersSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/pulldocument', sValidator('form', PullDocumentSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/1/revoke',
    sValidator(
      'json',
      type({
        token: type('string').describe('The token that needs to be revoked.'),
        'token_type_hint?': type("'refresh_token' | 'access_token'").describe(
          'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/token',
    sValidator(
      'json',
      type({
        'Get access token using authorization code?': AccessTokenSchema,
        'Get access token using device code and OTP?': DeviceAccessTokenSchema,
        'Get access token using refresh token?': RefreshTokenSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/1/user', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/xml/:uri', sValidator('param', type({ uri: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/oauth2/2/files/issued', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/2/xml/eaadhaar', (c) => { throw new Error('Not implemented') })
