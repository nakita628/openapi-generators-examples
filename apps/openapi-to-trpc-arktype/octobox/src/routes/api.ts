import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NotificationsSchema,
  PinnedSearchSchema,
  RefreshSettingSchema,
  SubjectUrlResponseSchema,
  UserSchema,
  WritePinnedSearchSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiNotificationsArchiveSelectedJson: t.procedure
    .input(type({ 'id?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiNotificationsDeleteSelectedJson: t.procedure
    .input(type({ 'id?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsJson: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer <= 100',
        'starred?': 'boolean',
        'archive?': 'boolean',
        'q?': 'string',
      }),
    )
    .output(NotificationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsLookupJson: t.procedure
    .input(type({ 'url?': 'string' }))
    .output(SubjectUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsMarkReadSelectedJson: t.procedure
    .input(type({ 'id?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotificationsMuteSelectedJson: t.procedure
    .input(type({ 'id?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiNotificationsIdStarJson: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiNotificationsSyncJson: t.procedure.output(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiNotificationsSyncingJson: t.procedure
    .output(type({ 'error?': type('string | null').describe('Any error from the last sync job') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNotificationsUnreadCountJson: t.procedure
    .output(type({ 'count?': type('number').describe('The number of unread notifications.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPinnedSearchesJson: t.procedure.output(type(PinnedSearchSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPinnedSearchesJson: t.procedure
    .input(WritePinnedSearchSchema)
    .output(PinnedSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPinnedSearchesIdJson: t.procedure
    .input(type({ id: 'number' }))
    .output(PinnedSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPinnedSearchesIdJson: t.procedure.input(type({ id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiPinnedSearchesIdJson: t.procedure
    .input(type({ id: 'number', 'query?': 'string', 'name?': 'string' }))
    .output(PinnedSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersProfileJson: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUsersIdJson: t.procedure
    .input(type({ id: 'number' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersIdJson: t.procedure
    .input(
      type({ id: 'number', 'personal_access_token?': 'string', 'refresh_interval?': 'number' }),
    )
    .output(RefreshSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
