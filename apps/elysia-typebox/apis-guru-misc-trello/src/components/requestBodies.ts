import {
  BoardsMembersSchema,
  OrganizationsMembersSchema,
  PrefsBoardVisibilityRestrictSchema,
  PrefsPermissionLevelSchema,
  WebhooksSchema,
} from './schemas'

export const BoardsMembersRequestBodySchema = BoardsMembersSchema

export const OrganizationsMembersRequestBodySchema = OrganizationsMembersSchema

export const PrefsBoardVisibilityRestrictRequestBodySchema = PrefsBoardVisibilityRestrictSchema

export const PrefsPermissionLevelRequestBodySchema = PrefsPermissionLevelSchema

export const WebhooksRequestBodySchema = WebhooksSchema
