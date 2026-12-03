import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '250',
        ),
        page_token: v.optional(v.string()),
        client_name: v.optional(v.string()),
        owner: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/clients', sValidator('json', OAuth2ClientSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/clients/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/clients/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', OAuth2ClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/clients/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/admin/clients/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', JsonPatchDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/clients/:id/lifespans',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', OAuth2ClientTokenLifespansSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/clients/:id/secrets/rotate',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/clients/:id/secrets/rotate',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/keys/:set', sValidator('param', v.object({ set: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/keys/:set',
    sValidator('param', v.object({ set: v.string() })),
    sValidator('json', JsonWebKeySetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/keys/:set',
    sValidator('param', v.object({ set: v.string() })),
    sValidator('json', CreateJsonWebKeySetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/keys/:set', sValidator('param', v.object({ set: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/keys/:set/:kid',
    sValidator('param', v.object({ set: v.string(), kid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/keys/:set/:kid',
    sValidator('param', v.object({ set: v.string(), kid: v.string() })),
    sValidator('json', JsonWebKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/keys/:set/:kid',
    sValidator('param', v.object({ set: v.string(), kid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/consent',
    sValidator('query', v.object({ consent_challenge: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/consent/accept',
    sValidator('query', v.object({ consent_challenge: v.string() })),
    sValidator('json', AcceptOAuth2ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/consent/reject',
    sValidator('query', v.object({ consent_challenge: v.string() })),
    sValidator('json', RejectOAuth2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/device/accept',
    sValidator('query', v.object({ device_challenge: v.string() })),
    sValidator('json', AcceptDeviceUserCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/login',
    sValidator('query', v.object({ login_challenge: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/login/accept',
    sValidator('query', v.object({ login_challenge: v.string() })),
    sValidator('json', AcceptOAuth2LoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/login/reject',
    sValidator('query', v.object({ login_challenge: v.string() })),
    sValidator('json', RejectOAuth2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/logout',
    sValidator('query', v.object({ logout_challenge: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/logout/accept',
    sValidator('query', v.object({ logout_challenge: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/logout/reject',
    sValidator('query', v.object({ logout_challenge: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/sessions/consent',
    sValidator(
      'query',
      v.object({
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(500n),
          ),
          '250',
        ),
        page_token: v.optional(v.string()),
        subject: v.string(),
        login_session_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/auth/sessions/consent',
    sValidator(
      'query',
      v.partial(
        v.object({
          subject: v.string(),
          client: v.string(),
          consent_request_id: v.string(),
          all: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/auth/sessions/login',
    sValidator('query', v.partial(v.object({ subject: v.string(), sid: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth2/introspect',
    sValidator(
      'form',
      v.object({
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional, space separated list of required scopes. If the access token was not granted one of the\nscopes, the result of active will be false.',
            ),
          ),
        ),
        token: v.pipe(
          v.string(),
          v.description(
            'The string value of the token. For access tokens, this\nis the "access_token" value returned from the token endpoint\ndefined in OAuth 2.0. For refresh tokens, this is the "refresh_token"\nvalue returned.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/tokens',
    sValidator('query', v.object({ client_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/trust/grants/jwt-bearer/issuers',
    sValidator(
      'query',
      v.object({
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '250',
        ),
        page_token: v.optional(v.string()),
        issuer: v.optional(v.string()),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/trust/grants/jwt-bearer/issuers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
