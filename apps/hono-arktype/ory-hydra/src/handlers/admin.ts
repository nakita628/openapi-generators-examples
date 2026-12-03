import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'page_token?': 'string',
        'client_name?': 'string',
        'owner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/clients', sValidator('json', OAuth2ClientSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/clients/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/clients/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', OAuth2ClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/clients/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/admin/clients/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', JsonPatchDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/clients/:id/lifespans',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', OAuth2ClientTokenLifespansSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/clients/:id/secrets/rotate', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/clients/:id/secrets/rotate',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/keys/:set', sValidator('param', type({ set: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/keys/:set',
    sValidator('param', type({ set: 'string' })),
    sValidator('json', JsonWebKeySetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/keys/:set',
    sValidator('param', type({ set: 'string' })),
    sValidator('json', CreateJsonWebKeySetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/keys/:set', sValidator('param', type({ set: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/keys/:set/:kid',
    sValidator('param', type({ set: 'string', kid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/keys/:set/:kid',
    sValidator('param', type({ set: 'string', kid: 'string' })),
    sValidator('json', JsonWebKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/keys/:set/:kid',
    sValidator('param', type({ set: 'string', kid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/consent',
    sValidator('query', type({ consent_challenge: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/consent/accept',
    sValidator('query', type({ consent_challenge: 'string' })),
    sValidator('json', AcceptOAuth2ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/consent/reject',
    sValidator('query', type({ consent_challenge: 'string' })),
    sValidator('json', RejectOAuth2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/device/accept',
    sValidator('query', type({ device_challenge: 'string' })),
    sValidator('json', AcceptDeviceUserCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/login',
    sValidator('query', type({ login_challenge: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/login/accept',
    sValidator('query', type({ login_challenge: 'string' })),
    sValidator('json', AcceptOAuth2LoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/login/reject',
    sValidator('query', type({ login_challenge: 'string' })),
    sValidator('json', RejectOAuth2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/requests/logout',
    sValidator('query', type({ logout_challenge: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/logout/accept',
    sValidator('query', type({ logout_challenge: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/oauth2/auth/requests/logout/reject',
    sValidator('query', type({ logout_challenge: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/oauth2/auth/sessions/consent',
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'page_token?': 'string',
        subject: 'string',
        'login_session_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/auth/sessions/consent',
    sValidator(
      'query',
      type({
        'subject?': 'string',
        'client?': 'string',
        'consent_request_id?': 'string',
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/oauth2/auth/sessions/login',
    sValidator('query', type({ 'subject?': 'string', 'sid?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/oauth2/introspect',
    sValidator(
      'form',
      type({
        'scope?': type('string').describe(
          'An optional, space separated list of required scopes. If the access token was not granted one of the\nscopes, the result of active will be false.',
        ),
        token: type('string').describe(
          'The string value of the token. For access tokens, this\nis the "access_token" value returned from the token endpoint\ndefined in OAuth 2.0. For refresh tokens, this is the "refresh_token"\nvalue returned.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/oauth2/tokens', sValidator('query', type({ client_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/trust/grants/jwt-bearer/issuers',
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'page_token?': 'string',
        'issuer?': 'string',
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
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/trust/grants/jwt-bearer/issuers/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
