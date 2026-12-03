import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        client_id: v.optional(v.string()),
        response_type: v.string(),
        redirect_uri: v.string(),
        state: v.string(),
        Code_challenge: v.optional(
          v.pipe(
            v.partial(v.object({ parameter: v.picklist(['Base64URL', 'SHA256']) })),
            v.metadata({ examples: ['base64_url_encode_without_padding(sha256(code_verifier))'] }),
          ),
        ),
        Code_challenge_method: v.optional(v.partial(v.object({ parameter: v.literal('S256') }))),
        dl_flow: v.optional(v.string()),
        Verified_mobile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth2/1/code', sValidator('json', DeviceAuthorizationCodeSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/1/file/upload',
    sValidator('header', v.partial(v.object({ path: v.string(), hmac: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/1/file/:uri', sValidator('param', v.object({ uri: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/issued', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/doctype', sValidator('form', DocTypeSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/issuers', sValidator('form', IssuerSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/parameters', sValidator('form', SearchParametersSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/pulldocument', sValidator('form', PullDocumentSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/1/revoke',
    sValidator(
      'json',
      v.object({
        token: v.pipe(v.string(), v.description('The token that needs to be revoked.')),
        token_type_hint: v.optional(
          v.pipe(
            v.picklist(['refresh_token', 'access_token']),
            v.description(
              'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/token',
    sValidator(
      'json',
      v.partial(
        v.object({
          'Get access token using authorization code': AccessTokenSchema,
          'Get access token using device code and OTP': DeviceAccessTokenSchema,
          'Get access token using refresh token': RefreshTokenSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/1/user', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/xml/:uri', sValidator('param', v.object({ uri: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/oauth2/2/files/issued', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/2/xml/eaadhaar', (c) => { throw new Error('Not implemented') })
