import { t, type UnwrapSchema } from 'elysia'
import {
  OCSMetaSchema,
  RecipientSchema,
  ShareSchema,
  StateSchema,
  UserStatusSchema,
} from '../../components/schemas'

export const OcsModel = {
  apiV1SearchRecipientsQuery: t.Object({
    'filterRecipientTypeClasses[]': t.Optional(
      t.Union([t.Array(t.String({ minLength: 1 })), t.Null()]),
    ),
    query: t.String(),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100, default: 10 })),
    offset: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: 0 }),
    ),
    id: t.Optional(t.Union([t.String({ default: null }), t.Null()])),
  }),
  apiV1SearchRecipientsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1SearchRecipientsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(RecipientSchema) }),
  }),
  apiV1SearchRecipientsResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1SearchRecipientsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1SearchRecipientsResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1GenerateSecretHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1GenerateSecretResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1CreateShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1CreateShareResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  apiV1CreateShareResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1UpdateShareStateParams: t.Object({ id: t.String() }),
  apiV1UpdateShareStateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1UpdateShareStateBody: t.Object({ state: StateSchema }),
  apiV1UpdateShareStateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  apiV1UpdateShareStateResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateShareStateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1UpdateShareStateResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateShareStateResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateShareUserStatusParams: t.Object({ id: t.String() }),
  apiV1UpdateShareUserStatusHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1UpdateShareUserStatusBody: t.Object({ userStatus: UserStatusSchema }),
  apiV1UpdateShareUserStatusResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  apiV1UpdateShareUserStatusResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateShareUserStatusResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1UpdateShareUserStatusResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1AddShareSourceParams: t.Object({ id: t.String() }),
  apiV1AddShareSourceHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1AddShareSourceBody: t.Object({
    class: t.String({ minLength: 1, description: 'Type class of the source' }),
    value: t.String({ minLength: 1, description: 'Value of the source' }),
  }),
  apiV1AddShareSourceResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  apiV1AddShareSourceResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1AddShareSourceResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1AddShareSourceResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1AddShareSourceResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1RemoveShareSourceParams: t.Object({ id: t.String() }),
  apiV1RemoveShareSourceQuery: t.Object({
    class: t.String({ minLength: 1 }),
    value: t.String({ minLength: 1 }),
  }),
  apiV1RemoveShareSourceHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1RemoveShareSourceResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  apiV1RemoveShareSourceResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1RemoveShareSourceResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1RemoveShareSourceResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1AddShareRecipientParams: t.Object({ id: t.String() }),
  apiV1AddShareRecipientHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1AddShareRecipientBody: t.Object({
    class: t.String({ minLength: 1, description: 'Type class of the recipient' }),
    value: t.String({ minLength: 1, description: 'Value of the recipient' }),
    instance: t.Optional(
      t.Union([t.String({ minLength: 1, description: 'Instance of the recipient' }), t.Null()]),
    ),
  }),
  apiV1AddShareRecipientResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  apiV1AddShareRecipientResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1AddShareRecipientResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1AddShareRecipientResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1AddShareRecipientResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1RemoveShareRecipientParams: t.Object({ id: t.String() }),
  apiV1RemoveShareRecipientQuery: t.Object({
    class: t.String({ minLength: 1 }),
    value: t.String({ minLength: 1 }),
    instance: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  }),
  apiV1RemoveShareRecipientHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1RemoveShareRecipientResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  apiV1RemoveShareRecipientResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1RemoveShareRecipientResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1RemoveShareRecipientResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateShareRecipientSecretParams: t.Object({ id: t.String() }),
  apiV1UpdateShareRecipientSecretHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  apiV1UpdateShareRecipientSecretBody: t.Object({
    class: t.String({ minLength: 1, description: 'Type class of the recipient' }),
    value: t.String({ minLength: 1, description: 'Value of the recipient' }),
    instance: t.Optional(
      t.Union([t.String({ minLength: 1, description: 'Instance of the recipient' }), t.Null()]),
    ),
    secret: t.String({ minLength: 1, description: 'Secret of the recipient' }),
  }),
  apiV1UpdateShareRecipientSecretResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  apiV1UpdateShareRecipientSecretResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateShareRecipientSecretResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1UpdateShareRecipientSecretResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateShareRecipientSecretResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateSharePropertyParams: t.Object({ id: t.String() }),
  apiV1UpdateSharePropertyHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1UpdateSharePropertyBody: t.Object({
    class: t.String({ minLength: 1, description: 'Type class of the property' }),
    value: t.Optional(t.Union([t.String({ description: 'Value of the property' }), t.Null()])),
  }),
  apiV1UpdateSharePropertyResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  apiV1UpdateSharePropertyResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateSharePropertyResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1UpdateSharePropertyResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateSharePropertyResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateSharePermissionParams: t.Object({ id: t.String() }),
  apiV1UpdateSharePermissionHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1UpdateSharePermissionBody: t.Object({
    class: t.String({ minLength: 1, description: 'Type class of the permission' }),
    enabled: t.Boolean({ description: 'Enabled state of the permission' }),
  }),
  apiV1UpdateSharePermissionResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  apiV1UpdateSharePermissionResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateSharePermissionResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1UpdateSharePermissionResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateSharePermissionResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateShareRecipientPermissionParams: t.Object({ id: t.String() }),
  apiV1UpdateShareRecipientPermissionHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  apiV1UpdateShareRecipientPermissionBody: t.Object({
    recipientClass: t.String({ minLength: 1, description: 'Type class of the recipient' }),
    recipientValue: t.String({ minLength: 1, description: 'Value of the recipient' }),
    recipientInstance: t.Optional(
      t.Union([t.String({ minLength: 1, description: 'Instance of the recipient' }), t.Null()]),
    ),
    permissionClass: t.String({ minLength: 1, description: 'Type class of the permission' }),
    enabled: t.Boolean({ description: 'Enabled state of the permission' }),
  }),
  apiV1UpdateShareRecipientPermissionResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  apiV1UpdateShareRecipientPermissionResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1UpdateShareRecipientPermissionResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1UpdateShareRecipientPermissionResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1SelectSharePermissionPresetParams: t.Object({ id: t.String() }),
  apiV1SelectSharePermissionPresetHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  apiV1SelectSharePermissionPresetBody: t.Object({
    permissionPresetClass: t.String({
      minLength: 1,
      description: 'New permission preset of the share',
    }),
  }),
  apiV1SelectSharePermissionPresetResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  apiV1SelectSharePermissionPresetResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1SelectSharePermissionPresetResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1SelectSharePermissionPresetResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1SelectSharePermissionPresetResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1GetShareParams: t.Object({ id: t.String() }),
  apiV1GetShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1GetShareBody: t.Object({
    secret: t.Optional(
      t.Union([t.String({ description: 'Secret of the share', default: null }), t.Null()]),
    ),
    arguments: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'Arguments for accessing the share',
        default: {},
      }),
    ),
  }),
  apiV1GetShareResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }) }),
  apiV1GetShareResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }) }),
  apiV1DeleteShareParams: t.Object({ id: t.String() }),
  apiV1DeleteShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1DeleteShareResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiV1DeleteShareResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1DeleteShareResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  apiV1GetSharesQuery: t.Object({
    filterSourceTypeClass: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
    filterSourceTypeValue: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
    filterState: t.Optional(
      t.Union([t.UnionEnum(['active', 'draft', 'deleted'], { default: undefined }), t.Null()]),
    ),
    filterUserStatus: t.Optional(
      t.Union([t.UnionEnum(['pending', 'accepted', 'rejected'], { default: undefined }), t.Null()]),
    ),
    lastShareID: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100, default: 100 })),
  }),
  apiV1GetSharesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiV1GetSharesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ShareSchema) }),
  }),
  apiV1GetSharesResponse400: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }) }),
  apiV1GetSharesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
