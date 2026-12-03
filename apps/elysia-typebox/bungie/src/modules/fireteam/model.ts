import { t, type UnwrapSchema } from 'elysia'
import {
  FireteamFireteamResponseSchema,
  SearchResultOfFireteamResponseSchema,
  SearchResultOfFireteamSummarySchema,
} from '../../components/schemas'

export const FireteamModel = {
  FireteamGetActivePrivateClanFireteamCountParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  FireteamGetActivePrivateClanFireteamCountResponse200: t.Object({
    Response: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  FireteamGetAvailableClanFireteamsParams: t.Object({
    activityType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateRange: t.Integer({ format: 'byte', maximum: 9007199254740991 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    platform: t.Integer({ format: 'byte', maximum: 9007199254740991 }),
    publicOnly: t.Integer({ format: 'byte', maximum: 9007199254740991 }),
    slotFilter: t.Integer({ format: 'byte', maximum: 9007199254740991 }),
  }),
  FireteamGetAvailableClanFireteamsQuery: t.Object({
    excludeImmediate: t.Optional(t.Boolean()),
    langFilter: t.Optional(t.String()),
  }),
  FireteamGetAvailableClanFireteamsResponse200: t.Object({
    Response: t.Optional(SearchResultOfFireteamSummarySchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  FireteamSearchPublicAvailableClanFireteamsParams: t.Object({
    activityType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dateRange: t.Integer({ format: 'byte', maximum: 9007199254740991 }),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    platform: t.Integer({ format: 'byte', maximum: 9007199254740991 }),
    slotFilter: t.Integer({ format: 'byte', maximum: 9007199254740991 }),
  }),
  FireteamSearchPublicAvailableClanFireteamsQuery: t.Object({
    excludeImmediate: t.Optional(t.Boolean()),
    langFilter: t.Optional(t.String()),
  }),
  FireteamSearchPublicAvailableClanFireteamsResponse200: t.Object({
    Response: t.Optional(SearchResultOfFireteamSummarySchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  FireteamGetMyClanFireteamsParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    includeClosed: t.Boolean(),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    platform: t.Integer({ format: 'byte', maximum: 9007199254740991 }),
  }),
  FireteamGetMyClanFireteamsQuery: t.Object({
    groupFilter: t.Optional(t.Boolean()),
    langFilter: t.Optional(t.String()),
  }),
  FireteamGetMyClanFireteamsResponse200: t.Object({
    Response: t.Optional(SearchResultOfFireteamResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  FireteamGetClanFireteamParams: t.Object({
    fireteamId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  FireteamGetClanFireteamResponse200: t.Object({
    Response: t.Optional(FireteamFireteamResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
} as const

export type FireteamModel = {
  [k in keyof typeof FireteamModel]: UnwrapSchema<(typeof FireteamModel)[k]>
}
