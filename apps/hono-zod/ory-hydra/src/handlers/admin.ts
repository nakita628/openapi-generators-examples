import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        client_name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/clients', sValidator('json', OAuth2ClientSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/clients/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/clients/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', OAuth2ClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/clients/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/admin/clients/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', JsonPatchDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/clients/:id/lifespans',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', OAuth2ClientTokenLifespansSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/clients/:id/secrets/rotate',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/clients/:id/secrets/rotate',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/keys/:set', sValidator('param', z.object({ set: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/keys/:set',
    sValidator('param', z.object({ set: z.string() })),
    sValidator('json', JsonWebKeySetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/keys/:set',
    sValidator('param', z.object({ set: z.string() })),
    sValidator('json', CreateJsonWebKeySetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/keys/:set', sValidator('param', z.object({ set: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/keys/:set/:kid',
    sValidator('param', z.object({ set: z.string(), kid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/keys/:set/:kid',
    sValidator('param', z.object({ set: z.string(), kid: z.string() })),
    sValidator('json', JsonWebKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/keys/:set/:kid',
    sValidator('param', z.object({ set: z.string(), kid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/consent',
    sValidator('query', z.object({ consent_challenge: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/consent/accept',
    sValidator('query', z.object({ consent_challenge: z.string() })),
    sValidator('json', AcceptOAuth2ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/consent/reject',
    sValidator('query', z.object({ consent_challenge: z.string() })),
    sValidator('json', RejectOAuth2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/device/accept',
    sValidator('query', z.object({ device_challenge: z.string() })),
    sValidator('json', AcceptDeviceUserCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/login',
    sValidator('query', z.object({ login_challenge: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/login/accept',
    sValidator('query', z.object({ login_challenge: z.string() })),
    sValidator('json', AcceptOAuth2LoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/login/reject',
    sValidator('query', z.object({ login_challenge: z.string() })),
    sValidator('json', RejectOAuth2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/logout',
    sValidator('query', z.object({ logout_challenge: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/logout/accept',
    sValidator('query', z.object({ logout_challenge: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/logout/reject',
    sValidator('query', z.object({ logout_challenge: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/sessions/consent',
    sValidator(
      'query',
      z.object({
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(500n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        subject: z.string(),
        login_session_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/auth/sessions/consent',
    sValidator(
      'query',
      z.object({
        subject: z.string().exactOptional(),
        client: z.string().exactOptional(),
        consent_request_id: z.string().exactOptional(),
        all: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/auth/sessions/login',
    sValidator(
      'query',
      z.object({ subject: z.string().exactOptional(), sid: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth2/introspect',
    sValidator(
      'form',
      z.object({
        scope: z
          .string()
          .meta({
            description:
              'An optional, space separated list of required scopes. If the access token was not granted one of the\nscopes, the result of active will be false.',
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'The string value of the token. For access tokens, this\nis the "access_token" value returned from the token endpoint\ndefined in OAuth 2.0. For refresh tokens, this is the "refresh_token"\nvalue returned.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/tokens',
    sValidator('query', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/trust/grants/jwt-bearer/issuers',
    sValidator(
      'query',
      z.object({
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        issuer: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/trust/grants/jwt-bearer/issuers',
    sValidator('json', TrustOAuth2JwtGrantIssuerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/trust/grants/jwt-bearer/issuers/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/trust/grants/jwt-bearer/issuers/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
