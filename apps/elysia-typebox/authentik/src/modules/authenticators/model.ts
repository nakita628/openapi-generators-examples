import { t, type UnwrapSchema } from 'elysia'
import { DeviceSchema, UsedBySchema } from '../../components/schemas'

export const AuthenticatorsModel = {
  authenticators_admin_all_listQuery: t.Object({
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  authenticators_admin_all_listResponse200: t.Array(DeviceSchema),
  authenticators_admin_duo_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_admin_duo_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_duo_updateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_admin_duo_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_duo_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_email_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_admin_email_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_email_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_email_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_email_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_endpoint_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_admin_endpoint_retrieveParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  authenticators_admin_endpoint_updateParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  authenticators_admin_endpoint_destroyParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  authenticators_admin_endpoint_partial_updateParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  authenticators_admin_sms_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_admin_sms_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_sms_updateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_admin_sms_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_sms_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_static_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_admin_static_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_static_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_static_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_static_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_totp_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_admin_totp_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_totp_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_totp_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_totp_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_webauthn_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_admin_webauthn_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_webauthn_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_webauthn_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_admin_webauthn_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_all_listResponse200: t.Array(DeviceSchema),
  authenticators_duo_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_duo_retrieveParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_duo_updateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_duo_destroyParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_duo_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_duo_used_by_listParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_duo_used_by_listResponse200: t.Array(UsedBySchema),
  authenticators_email_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_email_retrieveParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_email_updateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_email_destroyParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_email_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_email_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_email_used_by_listResponse200: t.Array(UsedBySchema),
  authenticators_endpoint_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_endpoint_retrieveParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  authenticators_endpoint_used_by_listParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  authenticators_endpoint_used_by_listResponse200: t.Array(UsedBySchema),
  authenticators_password_lock_createParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_password_unlock_createParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_sms_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_sms_retrieveParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_sms_updateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_sms_destroyParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_sms_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_sms_used_by_listParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_sms_used_by_listResponse200: t.Array(UsedBySchema),
  authenticators_static_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_static_retrieveParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_static_updateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_static_destroyParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_static_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_static_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_static_used_by_listResponse200: t.Array(UsedBySchema),
  authenticators_totp_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_totp_retrieveParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_totp_updateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_totp_destroyParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_totp_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_totp_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_totp_used_by_listResponse200: t.Array(UsedBySchema),
  authenticators_webauthn_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  authenticators_webauthn_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_webauthn_updateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_webauthn_destroyParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  authenticators_webauthn_partial_updateParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_webauthn_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  authenticators_webauthn_used_by_listResponse200: t.Array(UsedBySchema),
} as const

export type AuthenticatorsModel = {
  [k in keyof typeof AuthenticatorsModel]: UnwrapSchema<(typeof AuthenticatorsModel)[k]>
}
