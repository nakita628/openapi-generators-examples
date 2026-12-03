import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        status: CourierMessageStatusSchema.exactOptional(),
        recipient: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/courier/messages/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/identities',
    sValidator(
      'query',
      z.object({
        per_page: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(500n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        consistency: z.enum(['', 'strong', 'eventual']).exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        credentials_identifier: z.string().exactOptional(),
        preview_credentials_identifier_similar: z.string().exactOptional(),
        include_credential: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        organization_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/identities', sValidator('json', CreateIdentityBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/admin/identities', sValidator('json', PatchIdentitiesBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/identities/by/external/:externalID',
    sValidator('param', z.object({ externalID: z.string() })),
    sValidator(
      'query',
      z.object({
        include_credential: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'password',
                'oidc',
                'totp',
                'lookup_secret',
                'webauthn',
                'code',
                'passkey',
                'profile',
                'saml',
                'deviceauthn',
                'identifier_first',
                'link_recovery',
                'code_recovery',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_credential: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'password',
                'oidc',
                'totp',
                'lookup_secret',
                'webauthn',
                'code',
                'passkey',
                'profile',
                'saml',
                'deviceauthn',
                'identifier_first',
                'link_recovery',
                'code_recovery',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/identities/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateIdentityBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/identities/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/admin/identities/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', JsonPatchDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/identities/:id/credentials/:type',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        type: z.enum([
          'password',
          'oidc',
          'totp',
          'lookup_secret',
          'webauthn',
          'code',
          'passkey',
          'profile',
          'saml',
          'deviceauthn',
          'identifier_first',
          'link_recovery',
          'code_recovery',
        ]),
      }),
    ),
    sValidator('query', z.object({ identifier: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities/:id/sessions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        per_page: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(500n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/identities/:id/sessions',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/recovery/code',
    sValidator('json', CreateRecoveryCodeForIdentityBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/recovery/link',
    sValidator('query', z.object({ return_to: z.string().exactOptional() })),
    sValidator('json', CreateRecoveryLinkForIdentityBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sessions',
    sValidator(
      'query',
      z.object({
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['identity', 'devices'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/sessions', sValidator('json', ManageSessionsBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/sessions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['identity', 'devices'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/sessions/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch('/admin/sessions/:id/extend', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/admin/test-login-flows', sValidator('json', CreateTestLoginFlowBodySchema), (c) => { throw new Error('Not implemented') })
