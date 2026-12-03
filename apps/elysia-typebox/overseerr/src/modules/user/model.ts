import { t, type UnwrapSchema } from 'elysia'
import {
  MediaInfoSchema,
  MediaRequestSchema,
  PageInfoSchema,
  UserSchema,
} from '../../components/schemas'

export const UserModel = {
  getUserQuery: t.Object({
    take: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ example: 20 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    skip: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ example: 0 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(
      t.UnionEnum(['created', 'updated', 'requests', 'displayname'], { default: 'created' }),
    ),
  }),
  getUserResponse200: t.Object({
    pageInfo: t.Optional(PageInfoSchema),
    results: t.Optional(t.Array(UserSchema)),
  }),
  putUserBody: t.Object({
    ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    permissions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  putUserResponse200: t.Array(UserSchema),
  postUserBody: t.Object({
    email: t.Optional(t.String({ example: 'hey@itsme.com' })),
    username: t.Optional(t.String()),
    permissions: t.Optional(t.Number()),
  }),
  postUserImportFromPlexBody: t.Object({ plexIds: t.Optional(t.Array(t.String())) }),
  postUserImportFromPlexResponse201: t.Array(UserSchema),
  postUserRegisterPushSubscriptionBody: t.Object({
    endpoint: t.String(),
    auth: t.String(),
    p256dh: t.String(),
    userAgent: t.Optional(t.String()),
  }),
  getUserByUserIdPushSubscriptionsParams: t.Object({ userId: t.Number() }),
  getUserByUserIdPushSubscriptionsResponse200: t.Object({
    endpoint: t.Optional(t.String()),
    p256dh: t.Optional(t.String()),
    auth: t.Optional(t.String()),
    userAgent: t.Optional(t.String()),
  }),
  getUserByUserIdPushSubscriptionByEndpointParams: t.Object({
    userId: t.Number(),
    endpoint: t.String(),
  }),
  getUserByUserIdPushSubscriptionByEndpointResponse200: t.Object({
    endpoint: t.Optional(t.String()),
    p256dh: t.Optional(t.String()),
    auth: t.Optional(t.String()),
    userAgent: t.Optional(t.String()),
  }),
  deleteUserByUserIdPushSubscriptionByEndpointParams: t.Object({
    userId: t.Number(),
    endpoint: t.String(),
  }),
  getUserByUserIdParams: t.Object({ userId: t.Number() }),
  putUserByUserIdParams: t.Object({ userId: t.Number() }),
  deleteUserByUserIdParams: t.Object({ userId: t.Number() }),
  getUserByUserIdRequestsParams: t.Object({ userId: t.Number() }),
  getUserByUserIdRequestsQuery: t.Object({
    take: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ example: 20 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    skip: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ example: 0 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  getUserByUserIdRequestsResponse200: t.Object({
    pageInfo: t.Optional(PageInfoSchema),
    results: t.Optional(t.Array(MediaRequestSchema)),
  }),
  getUserByUserIdQuotaParams: t.Object({ userId: t.Number() }),
  getUserByUserIdQuotaResponse200: t.Object({
    movie: t.Optional(
      t.Object({
        days: t.Optional(t.Number({ example: 7 })),
        limit: t.Optional(t.Number({ example: 10 })),
        used: t.Optional(t.Number({ example: 6 })),
        remaining: t.Optional(t.Number({ example: 4 })),
        restricted: t.Optional(t.Boolean({ example: false })),
      }),
    ),
    tv: t.Optional(
      t.Object({
        days: t.Optional(t.Number({ example: 7 })),
        limit: t.Optional(t.Number({ example: 10 })),
        used: t.Optional(t.Number({ example: 6 })),
        remaining: t.Optional(t.Number({ example: 4 })),
        restricted: t.Optional(t.Boolean({ example: false })),
      }),
    ),
  }),
  getUserByUserIdWatchlistParams: t.Object({ userId: t.Number() }),
  getUserByUserIdWatchlistQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
  }),
  getUserByUserIdWatchlistResponse200: t.Object({
    page: t.Optional(t.Number()),
    totalPages: t.Optional(t.Number()),
    totalResults: t.Optional(t.Number()),
    results: t.Optional(
      t.Array(
        t.Object({
          tmdbId: t.Optional(t.Number({ example: 1 })),
          ratingKey: t.Optional(t.String()),
          type: t.Optional(t.String()),
          title: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  getUserByUserIdSettingsMainParams: t.Object({ userId: t.Number() }),
  getUserByUserIdSettingsMainResponse200: t.Object({
    username: t.Optional(t.String({ example: 'Mr User' })),
  }),
  postUserByUserIdSettingsMainParams: t.Object({ userId: t.Number() }),
  postUserByUserIdSettingsMainBody: t.Object({
    username: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  postUserByUserIdSettingsMainResponse200: t.Object({
    username: t.Optional(t.String({ example: 'Mr User' })),
  }),
  getUserByUserIdSettingsPasswordParams: t.Object({ userId: t.Number() }),
  getUserByUserIdSettingsPasswordResponse200: t.Object({
    hasPassword: t.Optional(t.Boolean({ example: true })),
  }),
  postUserByUserIdSettingsPasswordParams: t.Object({ userId: t.Number() }),
  postUserByUserIdSettingsPasswordBody: t.Object({
    currentPassword: t.Optional(t.Union([t.String(), t.Null()])),
    newPassword: t.String(),
  }),
  getUserByUserIdSettingsNotificationsParams: t.Object({ userId: t.Number() }),
  postUserByUserIdSettingsNotificationsParams: t.Object({ userId: t.Number() }),
  getUserByUserIdSettingsPermissionsParams: t.Object({ userId: t.Number() }),
  getUserByUserIdSettingsPermissionsResponse200: t.Object({
    permissions: t.Optional(t.Number({ example: 2 })),
  }),
  postUserByUserIdSettingsPermissionsParams: t.Object({ userId: t.Number() }),
  postUserByUserIdSettingsPermissionsBody: t.Object({ permissions: t.Number() }),
  postUserByUserIdSettingsPermissionsResponse200: t.Object({
    permissions: t.Optional(t.Number({ example: 2 })),
  }),
  getUserByUserIdWatch_dataParams: t.Object({ userId: t.Number() }),
  getUserByUserIdWatch_dataResponse200: t.Object({
    recentlyWatched: t.Optional(t.Array(MediaInfoSchema)),
    playCount: t.Optional(t.Number()),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
