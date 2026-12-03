import { t, type UnwrapSchema } from 'elysia'
import {
  AccessTokenSchema,
  ActivitySchema,
  GPGKeySchema,
  OrganizationSchema,
  ProjectSchema,
  PublicKeySchema,
  RepositorySchema,
  UserSchema,
  UserHeatmapDataSchema,
} from '../../components/schemas'

export const UsersModel = {
  userSearchQuery: t.Object({
    q: t.Optional(t.String()),
    uid: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userSearchResponse200: t.Object({
    data: t.Optional(t.Array(UserSchema)),
    ok: t.Optional(t.Boolean()),
  }),
  userGetParams: t.Object({ username: t.String() }),
  userListActivityFeedsParams: t.Object({ username: t.String() }),
  userListActivityFeedsQuery: t.Object({
    'only-performed-by': t.Optional(t.Boolean()),
    date: t.Optional(t.Date()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userListActivityFeedsResponse200: t.Array(ActivitySchema),
  userListFollowersParams: t.Object({ username: t.String() }),
  userListFollowersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userListFollowersResponse200: t.Array(UserSchema),
  userListFollowingParams: t.Object({ username: t.String() }),
  userListFollowingQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userListFollowingResponse200: t.Array(UserSchema),
  userCheckFollowingParams: t.Object({ username: t.String(), target: t.String() }),
  userListGPGKeysParams: t.Object({ username: t.String() }),
  userListGPGKeysQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userListGPGKeysResponse200: t.Array(GPGKeySchema),
  userGetHeatmapDataParams: t.Object({ username: t.String() }),
  userGetHeatmapDataResponse200: t.Array(UserHeatmapDataSchema),
  userListKeysParams: t.Object({ username: t.String() }),
  userListKeysQuery: t.Object({
    fingerprint: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userListKeysResponse200: t.Array(PublicKeySchema),
  orgListUserOrgsParams: t.Object({ username: t.String() }),
  orgListUserOrgsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  orgListUserOrgsResponse200: t.Array(OrganizationSchema),
  orgGetUserPermissionsParams: t.Object({ username: t.String(), org: t.String() }),
  userListProjectsParams: t.Object({ username: t.String() }),
  userListProjectsQuery: t.Object({
    state: t.Optional(t.UnionEnum(['open', 'closed', 'all'], { default: 'open' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userListProjectsResponse200: t.Array(ProjectSchema),
  userListReposParams: t.Object({ username: t.String() }),
  userListReposQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userListReposResponse200: t.Array(RepositorySchema),
  userListStarredParams: t.Object({ username: t.String() }),
  userListStarredQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userListStarredResponse200: t.Array(RepositorySchema),
  userListSubscriptionsParams: t.Object({ username: t.String() }),
  userListSubscriptionsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userListSubscriptionsResponse200: t.Array(RepositorySchema),
  userGetTokensParams: t.Object({ username: t.String() }),
  userGetTokensQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userGetTokensResponse200: t.Array(AccessTokenSchema),
  userCreateTokenParams: t.Object({ username: t.String() }),
  userDeleteAccessTokenParams: t.Object({ username: t.String(), token: t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
