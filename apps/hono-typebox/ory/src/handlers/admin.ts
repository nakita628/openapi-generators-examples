import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
        status: Type.Optional(CourierMessageStatusSchema),
        recipient: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/courier/messages/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities',
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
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
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
        consistency: Type.Optional(
          Type.Union([Type.Literal(''), Type.Literal('strong'), Type.Literal('eventual')]),
        ),
        ids: Type.Optional(Type.Array(Type.String())),
        credentials_identifier: Type.Optional(Type.String()),
        preview_credentials_identifier_similar: Type.Optional(Type.String()),
        include_credential: Type.Optional(Type.Array(Type.String())),
        organization_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/identities', tbValidator('json', CreateIdentityBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/admin/identities', tbValidator('json', PatchIdentitiesBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/identities/by/external/:externalID',
    tbValidator('param', Type.Object({ externalID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_credential: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('password'),
              Type.Literal('oidc'),
              Type.Literal('totp'),
              Type.Literal('lookup_secret'),
              Type.Literal('webauthn'),
              Type.Literal('code'),
              Type.Literal('passkey'),
              Type.Literal('profile'),
              Type.Literal('saml'),
              Type.Literal('deviceauthn'),
              Type.Literal('identifier_first'),
              Type.Literal('link_recovery'),
              Type.Literal('code_recovery'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_credential: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('password'),
              Type.Literal('oidc'),
              Type.Literal('totp'),
              Type.Literal('lookup_secret'),
              Type.Literal('webauthn'),
              Type.Literal('code'),
              Type.Literal('passkey'),
              Type.Literal('profile'),
              Type.Literal('saml'),
              Type.Literal('deviceauthn'),
              Type.Literal('identifier_first'),
              Type.Literal('link_recovery'),
              Type.Literal('code_recovery'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/identities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateIdentityBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/identities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/identities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', JsonPatchDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/identities/:id/credentials/:type',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        type: Type.Union([
          Type.Literal('password'),
          Type.Literal('oidc'),
          Type.Literal('totp'),
          Type.Literal('lookup_secret'),
          Type.Literal('webauthn'),
          Type.Literal('code'),
          Type.Literal('passkey'),
          Type.Literal('profile'),
          Type.Literal('saml'),
          Type.Literal('deviceauthn'),
          Type.Literal('identifier_first'),
          Type.Literal('link_recovery'),
          Type.Literal('code_recovery'),
        ]),
      }),
    ),
    tbValidator('query', Type.Object({ identifier: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/identities/:id/sessions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        per_page: Type.Optional(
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
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
        active: Type.Optional(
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
    '/admin/identities/:id/sessions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/recovery/code',
    tbValidator('json', CreateRecoveryCodeForIdentityBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/recovery/link',
    tbValidator('query', Type.Object({ return_to: Type.Optional(Type.String()) })),
    tbValidator('json', CreateRecoveryLinkForIdentityBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/sessions',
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
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expand: Type.Optional(
          Type.Array(Type.Union([Type.Literal('identity'), Type.Literal('devices')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/sessions', tbValidator('json', ManageSessionsBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/sessions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.Array(Type.Union([Type.Literal('identity'), Type.Literal('devices')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/sessions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/sessions/:id/extend',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/test-login-flows', tbValidator('json', CreateTestLoginFlowBodySchema), (c) => { throw new Error('Not implemented') })
