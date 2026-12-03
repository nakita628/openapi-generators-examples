import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
        status: v.optional(CourierMessageStatusSchema),
        recipient: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/courier/messages/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/identities',
    sValidator(
      'query',
      v.object({
        per_page: v.optional(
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
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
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
        consistency: v.optional(v.picklist(['', 'strong', 'eventual'])),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        credentials_identifier: v.optional(v.string()),
        preview_credentials_identifier_similar: v.optional(v.string()),
        include_credential: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        organization_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/identities', sValidator('json', CreateIdentityBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/admin/identities', sValidator('json', PatchIdentitiesBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/identities/by/external/:externalID',
    sValidator('param', v.object({ externalID: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_credential: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_credential: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/identities/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateIdentityBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/identities/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/admin/identities/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', JsonPatchDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/identities/:id/credentials/:type',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        type: v.picklist([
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
    sValidator('query', v.partial(v.object({ identifier: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities/:id/sessions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        per_page: v.optional(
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
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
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
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/identities/:id/sessions',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/recovery/code',
    sValidator('json', CreateRecoveryCodeForIdentityBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/recovery/link',
    sValidator('query', v.partial(v.object({ return_to: v.string() }))),
    sValidator('json', CreateRecoveryLinkForIdentityBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sessions',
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
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['identity', 'devices'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/sessions', sValidator('json', ManageSessionsBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/sessions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['identity', 'devices'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admin/sessions/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch('/admin/sessions/:id/extend', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/admin/test-login-flows', sValidator('json', CreateTestLoginFlowBodySchema), (c) => { throw new Error('Not implemented') })
