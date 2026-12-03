import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MediaInfoSchema,
  MediaRequestSchema,
  NotificationAgentTypesSchema,
  PageInfoSchema,
  UserSchema,
  UserSettingsNotificationsSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure
    .input(
      type({
        'take?': 'number | null',
        'skip?': 'number | null',
        'sort?': "'created' | 'updated' | 'requests' | 'displayname'",
      }),
    )
    .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(UserSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUser: t.procedure
    .input(type({ 'ids?': 'number.integer[]', 'permissions?': 'number.integer' }))
    .output(type(UserSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUser: t.procedure
    .input(type({ 'email?': 'string', 'username?': 'string', 'permissions?': 'number' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserImportFromPlex: t.procedure
    .input(type({ 'plexIds?': 'string[]' }))
    .output(type(UserSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserRegisterPushSubscription: t.procedure
    .input(type({ endpoint: 'string', auth: 'string', p256dh: 'string', 'userAgent?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPushSubscriptions: t.procedure
    .input(type({ userId: 'number' }))
    .output(
      type({
        'endpoint?': 'string',
        'p256dh?': 'string',
        'auth?': 'string',
        'userAgent?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPushSubscriptionEndpoint: t.procedure
    .input(type({ userId: 'number', endpoint: 'string' }))
    .output(
      type({
        'endpoint?': 'string',
        'p256dh?': 'string',
        'auth?': 'string',
        'userAgent?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIdPushSubscriptionEndpoint: t.procedure
    .input(type({ userId: 'number', endpoint: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(type({ userId: 'number' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserId: t.procedure
    .input(
      type({
        userId: 'number',
        id: 'number.integer',
        email: 'string',
        'username?': 'string',
        'plexToken?': 'string',
        'plexUsername?': 'string',
        'userType?': 'number.integer',
        'permissions?': 'number',
        'avatar?': 'string',
        createdAt: 'string',
        updatedAt: 'string',
        'requestCount?': 'number',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure
    .input(type({ userId: 'number' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdRequests: t.procedure
    .input(type({ userId: 'number', 'take?': 'number | null', 'skip?': 'number | null' }))
    .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(MediaRequestSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdQuota: t.procedure
    .input(type({ userId: 'number' }))
    .output(
      type({
        'movie?': type({
          'days?': 'number',
          'limit?': 'number',
          'used?': 'number',
          'remaining?': 'number',
          'restricted?': 'boolean',
        }),
        'tv?': type({
          'days?': 'number',
          'limit?': 'number',
          'used?': 'number',
          'remaining?': 'number',
          'restricted?': 'boolean',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdWatchlist: t.procedure
    .input(type({ userId: 'number', 'page?': 'number' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(
          type({
            'tmdbId?': 'number',
            'ratingKey?': 'string',
            'type?': 'string',
            'title?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsMain: t.procedure
    .input(type({ userId: 'number' }))
    .output(type({ 'username?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsMain: t.procedure
    .input(type({ userId: 'number', 'username?': 'string | null' }))
    .output(type({ 'username?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsPassword: t.procedure
    .input(type({ userId: 'number' }))
    .output(type({ 'hasPassword?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsPassword: t.procedure
    .input(type({ userId: 'number', 'currentPassword?': 'string | null', newPassword: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsNotifications: t.procedure
    .input(type({ userId: 'number' }))
    .output(UserSettingsNotificationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsNotifications: t.procedure
    .input(
      type({
        userId: 'number',
        'notificationTypes?': NotificationAgentTypesSchema,
        'emailEnabled?': 'boolean',
        'pgpKey?': 'string | null',
        'discordEnabled?': 'boolean',
        'discordEnabledTypes?': 'number | null',
        'discordId?': 'string | null',
        'pushbulletAccessToken?': 'string | null',
        'pushoverApplicationToken?': 'string | null',
        'pushoverUserKey?': 'string | null',
        'pushoverSound?': 'string | null',
        'telegramEnabled?': 'boolean',
        'telegramBotUsername?': 'string | null',
        'telegramChatId?': 'string | null',
        'telegramSendSilently?': 'boolean | null',
      }),
    )
    .output(UserSettingsNotificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdSettingsPermissions: t.procedure
    .input(type({ userId: 'number' }))
    .output(type({ 'permissions?': 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIdSettingsPermissions: t.procedure
    .input(type({ userId: 'number', permissions: 'number' }))
    .output(type({ 'permissions?': 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdWatchData: t.procedure
    .input(type({ userId: 'number' }))
    .output(type({ 'recentlyWatched?': type(MediaInfoSchema).array(), 'playCount?': 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
