import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        client_id: z.string().exactOptional(),
        response_type: z.string(),
        redirect_uri: z.string(),
        state: z.string(),
        Code_challenge: z
          .object({ parameter: z.enum(['Base64URL', 'SHA256']).exactOptional() })
          .meta({ examples: ['base64_url_encode_without_padding(sha256(code_verifier))'] })
          .exactOptional(),
        Code_challenge_method: z
          .object({ parameter: z.literal('S256').exactOptional() })
          .exactOptional(),
        dl_flow: z.string().exactOptional(),
        Verified_mobile: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth2/1/code', sValidator('json', DeviceAuthorizationCodeSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/1/file/upload',
    sValidator(
      'header',
      z.object({ path: z.string().exactOptional(), hmac: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/1/file/:uri', sValidator('param', z.object({ uri: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/issued', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/files/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/doctype', sValidator('form', DocTypeSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/issuers', sValidator('form', IssuerSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/parameters', sValidator('form', SearchParametersSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth2/1/pull/pulldocument', sValidator('form', PullDocumentSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/1/revoke',
    sValidator(
      'json',
      z.object({
        token: z.string().meta({ description: 'The token that needs to be revoked.' }),
        token_type_hint: z
          .enum(['refresh_token', 'access_token'])
          .meta({
            description:
              'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/1/token',
    sValidator(
      'json',
      z.object({
        'Get access token using authorization code': AccessTokenSchema.exactOptional(),
        'Get access token using device code and OTP': DeviceAccessTokenSchema.exactOptional(),
        'Get access token using refresh token': RefreshTokenSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/1/user', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/1/xml/:uri', sValidator('param', z.object({ uri: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/oauth2/2/files/issued', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/2/xml/eaadhaar', (c) => { throw new Error('Not implemented') })
