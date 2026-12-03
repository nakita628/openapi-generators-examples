import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CourierMessageStatusSchema,
  CreateIdentityBodySchema,
  CreateRecoveryCodeForIdentityBodySchema,
  CreateRecoveryLinkForIdentityBodySchema,
  CreateTestLoginFlowBodySchema,
  JsonPatchDocumentSchema,
  ManageSessionsBodySchema,
  PatchIdentitiesBodySchema,
  UpdateIdentityBodySchema,
} from '../components'

export const adminHandler = new Hono()
  .get(
    '/admin/courier/messages',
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
        'status?': CourierMessageStatusSchema,
        'recipient?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/courier/messages/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/identities',
    sValidator(
      'query',
      type({
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
        'consistency?': "'' | 'strong' | 'eventual'",
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'credentials_identifier?': 'string',
        'preview_credentials_identifier_similar?': 'string',
        'include_credential?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'organization_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/identities', sValidator('json', CreateIdentityBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/admin/identities', sValidator('json', PatchIdentitiesBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/identities/by/external/:externalID',
    sValidator('param', type({ externalID: 'string' })),
    sValidator(
      'query',
      type({
        'include_credential?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'password' | 'oidc' | 'totp' | 'lookup_secret' | 'webauthn' | 'code' | 'passkey' | 'profile' | 'saml' | 'deviceauthn' | 'identifier_first' | 'link_recovery' | 'code_recovery'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'include_credential?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'password' | 'oidc' | 'totp' | 'lookup_secret' | 'webauthn' | 'code' | 'passkey' | 'profile' | 'saml' | 'deviceauthn' | 'identifier_first' | 'link_recovery' | 'code_recovery'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/identities/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateIdentityBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/identities/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/admin/identities/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', JsonPatchDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/identities/:id/credentials/:type',
    sValidator(
      'param',
      type({
        id: 'string',
        type: "'password' | 'oidc' | 'totp' | 'lookup_secret' | 'webauthn' | 'code' | 'passkey' | 'profile' | 'saml' | 'deviceauthn' | 'identifier_first' | 'link_recovery' | 'code_recovery'",
      }),
    ),
    sValidator('query', type({ 'identifier?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities/:id/sessions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/identities/:id/sessions', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/recovery/code',
    sValidator('json', CreateRecoveryCodeForIdentityBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/recovery/link',
    sValidator('query', type({ 'return_to?': 'string' })),
    sValidator('json', CreateRecoveryLinkForIdentityBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sessions',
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
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'identity' | 'devices'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/sessions', sValidator('json', ManageSessionsBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/sessions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'identity' | 'devices'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/sessions/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch('/admin/sessions/:id/extend', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/admin/test-login-flows', sValidator('json', CreateTestLoginFlowBodySchema), (c) => { throw new Error('Not implemented') })
