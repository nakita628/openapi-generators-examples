import { t, type UnwrapSchema } from 'elysia'

export const AccountModel = {
  Account_GetDomainWhitelistQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Account_DeleteDomainWhitelistParams: t.Object({ whitelistId: t.String() }),
  Account_GetGuestsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortBy: t.Optional(t.String()),
    sortDirection: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    textSearch: t.Optional(t.String()),
  }),
  Account_GetGuestsCountQuery: t.Object({ textSearch: t.Optional(t.String()) }),
  Account_GetGuestParams: t.Object({
    guestId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Account_PostGuestParams: t.Object({
    guestId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Account_DeleteGuestParams: t.Object({
    guestId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Account_GetPermissionsParams: t.Object({
    guestId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Account_GetPermissionsQuery: t.Object({
    entityType: t.Optional(t.UnionEnum(['datapoint', 'group'], { default: undefined })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(t.UnionEnum(['r', 'w'], { default: undefined })),
    entityId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  Account_GetPermissionsCountParams: t.Object({
    guestId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Account_GetPermissionsCountQuery: t.Object({
    entityType: t.Optional(t.UnionEnum(['datapoint', 'group'], { default: undefined })),
    type: t.Optional(t.UnionEnum(['r', 'w'], { default: undefined })),
    entityId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  Account_PatchPermissionsParams: t.Object({
    guestId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    type: t.UnionEnum(['datapoint', 'group'], { default: undefined }),
  }),
  postAccountGuestsByGuestIdByTypePermissionsPatchParams: t.Object({
    guestId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    type: t.UnionEnum(['datapoint', 'group'], { default: undefined }),
  }),
  Account_GetIpBlacklistQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Account_DeleteIpBlacklistParams: t.Object({ blacklistId: t.String() }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
