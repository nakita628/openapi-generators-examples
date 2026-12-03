import { t, type UnwrapSchema } from 'elysia'
import {
  PortainerAPIKeySchema,
  PortainerUserSchema,
  UsersEffectiveAccessEntrySchema,
} from '../../components/schemas'

export const UsersModel = {
  UserListQuery: t.Object({ environmentId: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  UserListResponse200: t.Array(PortainerUserSchema),
  UserInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  UserUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  UserDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  UserEffectiveAccessInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  UserEffectiveAccessInspectResponse200: t.Array(UsersEffectiveAccessEntrySchema),
  HelmUserRepositoriesListParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  HelmUserRepositoryCreateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  HelmUserRepositoryDeleteParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    repositoryID: t.Integer({ maximum: 9007199254740991 }),
  }),
  UserMembershipsInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  UserUpdatePasswordParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  UserGetAPIKeysParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  UserGetAPIKeysResponse200: t.Array(PortainerAPIKeySchema),
  UserGenerateAPIKeyParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  UserRemoveAPIKeyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    keyID: t.Integer({ maximum: 9007199254740991 }),
  }),
  UserAdminInitHeaders: t.Object({ 'x-setup-token': t.Optional(t.String()) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
