import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
        client_name: Type.Optional(Type.String()),
        owner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/clients', tbValidator('json', OAuth2ClientSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/clients/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/clients/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', OAuth2ClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/clients/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/admin/clients/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', JsonPatchDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/clients/:id/lifespans',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', OAuth2ClientTokenLifespansSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/clients/:id/secrets/rotate',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/clients/:id/secrets/rotate',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/keys/:set', tbValidator('param', Type.Object({ set: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/keys/:set',
    tbValidator('param', Type.Object({ set: Type.String() })),
    tbValidator('json', JsonWebKeySetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/keys/:set',
    tbValidator('param', Type.Object({ set: Type.String() })),
    tbValidator('json', CreateJsonWebKeySetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/keys/:set', tbValidator('param', Type.Object({ set: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/keys/:set/:kid',
    tbValidator('param', Type.Object({ set: Type.String(), kid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/keys/:set/:kid',
    tbValidator('param', Type.Object({ set: Type.String(), kid: Type.String() })),
    tbValidator('json', JsonWebKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/keys/:set/:kid',
    tbValidator('param', Type.Object({ set: Type.String(), kid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/consent',
    tbValidator('query', Type.Object({ consent_challenge: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/consent/accept',
    tbValidator('query', Type.Object({ consent_challenge: Type.String() })),
    tbValidator('json', AcceptOAuth2ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/consent/reject',
    tbValidator('query', Type.Object({ consent_challenge: Type.String() })),
    tbValidator('json', RejectOAuth2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/device/accept',
    tbValidator('query', Type.Object({ device_challenge: Type.String() })),
    tbValidator('json', AcceptDeviceUserCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/login',
    tbValidator('query', Type.Object({ login_challenge: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/login/accept',
    tbValidator('query', Type.Object({ login_challenge: Type.String() })),
    tbValidator('json', AcceptOAuth2LoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/login/reject',
    tbValidator('query', Type.Object({ login_challenge: Type.String() })),
    tbValidator('json', RejectOAuth2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/logout',
    tbValidator('query', Type.Object({ logout_challenge: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/logout/accept',
    tbValidator('query', Type.Object({ logout_challenge: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/logout/reject',
    tbValidator('query', Type.Object({ logout_challenge: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/sessions/consent',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
        subject: Type.String(),
        login_session_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/auth/sessions/consent',
    tbValidator(
      'query',
      Type.Object({
        subject: Type.Optional(Type.String()),
        client: Type.Optional(Type.String()),
        consent_request_id: Type.Optional(Type.String()),
        all: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/auth/sessions/login',
    tbValidator(
      'query',
      Type.Object({ subject: Type.Optional(Type.String()), sid: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth2/introspect',
    tbValidator(
      'form',
      Type.Object({
        scope: Type.Optional(
          Type.String({
            description:
              'An optional, space separated list of required scopes. If the access token was not granted one of the\nscopes, the result of active will be false.',
          }),
        ),
        token: Type.String({
          description:
            'The string value of the token. For access tokens, this\nis the "access_token" value returned from the token endpoint\ndefined in OAuth 2.0. For refresh tokens, this is the "refresh_token"\nvalue returned.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/tokens',
    tbValidator('query', Type.Object({ client_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/trust/grants/jwt-bearer/issuers',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
        issuer: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/trust/grants/jwt-bearer/issuers',
    tbValidator('json', TrustOAuth2JwtGrantIssuerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/trust/grants/jwt-bearer/issuers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/trust/grants/jwt-bearer/issuers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
