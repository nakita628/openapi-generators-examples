import { t, type UnwrapSchema } from 'elysia'

export const FireteamModel = {
  FireteamGetActivePrivateClanFireteamCountParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  FireteamGetAvailableClanFireteamsParams: t.Object({
    activityType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateRange: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    platform: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
    publicOnly: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
    slotFilter: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
  }),
  FireteamGetAvailableClanFireteamsQuery: t.Object({
    excludeImmediate: t.Optional(t.Boolean()),
    langFilter: t.Optional(t.String()),
  }),
  FireteamGetMyClanFireteamsParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    includeClosed: t.Boolean(),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    platform: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
  }),
  FireteamGetMyClanFireteamsQuery: t.Object({
    groupFilter: t.Optional(t.Boolean()),
    langFilter: t.Optional(t.String()),
  }),
  FireteamGetClanFireteamParams: t.Object({
    fireteamId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  FireteamSearchPublicAvailableClanFireteamsParams: t.Object({
    activityType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateRange: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    platform: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
    slotFilter: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
  }),
  FireteamSearchPublicAvailableClanFireteamsQuery: t.Object({
    excludeImmediate: t.Optional(t.Boolean()),
    langFilter: t.Optional(t.String()),
  }),
} as const

export type FireteamModel = {
  [k in keyof typeof FireteamModel]: UnwrapSchema<(typeof FireteamModel)[k]>
}
