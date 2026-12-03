import { t, type UnwrapSchema } from 'elysia'

export const AdminPortalLinkTokensModel = {
  createAdminPortalLinkTokenBody: t.Object(
    {
      organization_id: t.Optional(t.String({ pattern: '^org_\\w{27}$' })),
      it_contact_id: t.Optional(t.String({ minLength: 1 })),
      scopes: t.Optional(t.Array(t.String({ minLength: 1 }))),
      seconds_until_expiration: t.Optional(
        t.Integer({ maximum: 86400, exclusiveMinimum: 0, default: 3600 }),
      ),
    },
    { additionalProperties: false },
  ),
  createAdminPortalLinkTokenResponse201: t.Object(
    {
      object: t.Literal('admin_portal_link_token'),
      id: t.String({
        pattern: '^aplt_[0-9A-Fa-f]{32}$',
        example: 'aplt_3beecc9c60adb5f9b850e91a83beecc9',
      }),
      admin_portal_link_id: t.String({
        pattern: '^apl_\\w{27}$',
        example: 'apl_3beecc9c60adb5f9b850e91a8d2',
        description: 'The origin-level admin_portal_link this token was issued for.',
      }),
      instance_id: t.String({
        pattern: '^ins_\\w{27}$',
        example: 'ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
      }),
      organization_id: t.Union([
        t.String({
          pattern: '^org_\\w{27}$',
          example: 'org_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
          description: 'Optional. Present only when the link is scoped to an existing org.',
        }),
        t.Null(),
      ]),
      it_contact_id: t.Union([
        t.String({
          example: 'usr_abc123',
          description: 'Optional opaque reference to the IT contact associated with this link.',
        }),
        t.Null(),
      ]),
      scopes: t.Union([
        t.Array(t.String(), {
          example: ['admin_portal:read'],
          description: 'Caller-provided scopes for this token.',
        }),
        t.Null(),
      ]),
      token: t.String({
        example: 'aplt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
        description:
          'The single-use admin portal link token. Returned only on creation. URL-borne; treat as a secret.',
      }),
      revoked: t.Boolean({ example: false }),
      revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
      expired: t.Boolean({ example: false }),
      expiration: t.Union([
        t.Number({
          example: 1716883200000,
          description: 'The timestamp for when the token will expire, in milliseconds.',
        }),
        t.Null(),
      ]),
      created_at: t.Number({
        example: 1716883200000,
        description: 'The timestamp for when the token was created, in milliseconds.',
      }),
      updated_at: t.Number({
        example: 1716883200000,
        description: 'The timestamp for when the token was last updated, in milliseconds.',
      }),
    },
    { additionalProperties: false },
  ),
  createAdminPortalLinkTokenResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  createAdminPortalLinkTokenResponse401: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  createAdminPortalLinkTokenResponse403: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  createAdminPortalLinkTokenResponse409: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  revokeAdminPortalLinkTokenParams: t.Object({
    adminPortalLinkTokenID: t.String({ pattern: '^aplt_[0-9A-Fa-f]{32}$' }),
  }),
  revokeAdminPortalLinkTokenBody: t.Object(
    { revocation_reason: t.Optional(t.Union([t.String(), t.Null()])) },
    { additionalProperties: false },
  ),
  revokeAdminPortalLinkTokenResponse200: t.Object(
    {
      object: t.Literal('admin_portal_link_token'),
      id: t.String({
        pattern: '^aplt_[0-9A-Fa-f]{32}$',
        example: 'aplt_3beecc9c60adb5f9b850e91a83beecc9',
      }),
      admin_portal_link_id: t.String({
        pattern: '^apl_\\w{27}$',
        example: 'apl_3beecc9c60adb5f9b850e91a8d2',
        description: 'The origin-level admin_portal_link this token was issued for.',
      }),
      instance_id: t.String({
        pattern: '^ins_\\w{27}$',
        example: 'ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
      }),
      organization_id: t.Union([
        t.String({
          pattern: '^org_\\w{27}$',
          example: 'org_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
          description: 'Optional. Present only when the link is scoped to an existing org.',
        }),
        t.Null(),
      ]),
      it_contact_id: t.Union([
        t.String({
          example: 'usr_abc123',
          description: 'Optional opaque reference to the IT contact associated with this link.',
        }),
        t.Null(),
      ]),
      scopes: t.Union([
        t.Array(t.String(), {
          example: ['admin_portal:read'],
          description: 'Caller-provided scopes for this token.',
        }),
        t.Null(),
      ]),
      revoked: t.Boolean({ example: false }),
      revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
      expired: t.Boolean({ example: false }),
      expiration: t.Union([
        t.Number({
          example: 1716883200000,
          description: 'The timestamp for when the token will expire, in milliseconds.',
        }),
        t.Null(),
      ]),
      created_at: t.Number({
        example: 1716883200000,
        description: 'The timestamp for when the token was created, in milliseconds.',
      }),
      updated_at: t.Number({
        example: 1716883200000,
        description: 'The timestamp for when the token was last updated, in milliseconds.',
      }),
    },
    { additionalProperties: false },
  ),
  revokeAdminPortalLinkTokenResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  revokeAdminPortalLinkTokenResponse401: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  revokeAdminPortalLinkTokenResponse403: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  revokeAdminPortalLinkTokenResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
} as const

export type AdminPortalLinkTokensModel = {
  [k in keyof typeof AdminPortalLinkTokensModel]: UnwrapSchema<
    (typeof AdminPortalLinkTokensModel)[k]
  >
}
