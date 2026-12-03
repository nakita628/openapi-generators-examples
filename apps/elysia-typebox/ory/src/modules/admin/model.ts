import { t, type UnwrapSchema } from 'elysia'
import { IdentitySchema, MessageSchema, SessionSchema } from '../../components/schemas'

export const AdminModel = {
  listCourierMessagesQuery: t.Object({
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 250 })),
    page_token: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['queued', 'sent', 'processing', 'abandoned'], {
        description: "A Message's Status",
        default: undefined,
      }),
    ),
    recipient: t.Optional(t.String()),
  }),
  listCourierMessagesResponse200: t.Array(MessageSchema),
  getCourierMessageParams: t.Object({ id: t.String() }),
  listIdentitiesQuery: t.Object({
    per_page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 250 })),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500, default: 250 })),
    page_token: t.Optional(t.String()),
    consistency: t.Optional(t.UnionEnum(['', 'strong', 'eventual'], { default: undefined })),
    ids: t.Optional(t.Array(t.String())),
    credentials_identifier: t.Optional(t.String()),
    preview_credentials_identifier_similar: t.Optional(t.String()),
    include_credential: t.Optional(t.Array(t.String())),
    organization_id: t.Optional(t.String()),
  }),
  listIdentitiesResponse200: t.Array(IdentitySchema),
  getIdentityByExternalIDParams: t.Object({ externalID: t.String() }),
  getIdentityByExternalIDQuery: t.Object({
    include_credential: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getIdentityParams: t.Object({ id: t.String() }),
  getIdentityQuery: t.Object({
    include_credential: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  updateIdentityParams: t.Object({ id: t.String() }),
  deleteIdentityParams: t.Object({ id: t.String() }),
  patchIdentityParams: t.Object({ id: t.String() }),
  deleteIdentityCredentialsParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  }),
  deleteIdentityCredentialsQuery: t.Object({ identifier: t.Optional(t.String()) }),
  listIdentitySessionsParams: t.Object({ id: t.String() }),
  listIdentitySessionsQuery: t.Object({
    per_page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 250 })),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500, default: 250 })),
    page_token: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
  }),
  listIdentitySessionsResponse200: t.Array(SessionSchema),
  deleteIdentitySessionsParams: t.Object({ id: t.String() }),
  createRecoveryLinkForIdentityQuery: t.Object({ return_to: t.Optional(t.String()) }),
  listSessionsQuery: t.Object({
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 250 })),
    page_token: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    expand: t.Optional(t.Array(t.UnionEnum(['identity', 'devices'], { default: undefined }))),
  }),
  listSessionsResponse200: t.Array(SessionSchema),
  getSessionParams: t.Object({ id: t.String() }),
  getSessionQuery: t.Object({
    expand: t.Optional(t.Array(t.UnionEnum(['identity', 'devices'], { default: undefined }))),
  }),
  disableSessionParams: t.Object({ id: t.String() }),
  extendSessionParams: t.Object({ id: t.String() }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
