import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const appsRouter = t.router({
  getApps: t.procedure
    .input(
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': 'number.integer',
        'limit?': 'number.integer',
        'userId?': 'string',
        'isOwner?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApps: t.procedure
    .input(
      type({
        developerId: 'string',
        name: 'string',
        'type?': 'string',
        'model?': 'string',
        'customData?': 'string',
        'attributes?': 'string',
        'restrict?': 'string',
        'allow?': 'string',
        'access?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsBySafeNameSafeName: t.procedure
    .input(type({ safeName: 'string', 'userId?': 'string', 'trackViews?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsTextSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        text: 'string',
        fields: 'string',
        'pageNumber?': 'number.integer',
        'limit?': 'number.integer',
        'userId?': 'string',
        'isOwned?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsVersions: t.procedure
    .input(
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': 'number.integer',
        'limit?': 'number.integer',
        'developerId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppId: t.procedure
    .input(type({ appId: 'string', 'userId?': 'string', 'trackViews?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppId: t.procedure
    .input(type({ appId: 'string', developerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdLive: t.procedure
    .input(type({ appId: 'string', developerId: 'string', version: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdPublish: t.procedure
    .input(
      type({
        appId: 'string',
        developerId: 'string',
        version: 'number.integer',
        'autoApprove?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdVersionsVersion: t.procedure
    .input(type({ appId: 'string', version: 'number.integer', 'developerId?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdVersionsVersion: t.procedure
    .input(
      type({
        appId: 'string',
        version: 'string',
        developerId: 'string',
        'name?': 'string',
        'type?': 'string',
        'model?': 'string',
        'customData?': 'string',
        'attributes?': 'string',
        'restrict?': 'string',
        'allow?': 'string',
        'access?': 'string',
        'approvalRequired?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdVersionsVersion: t.procedure
    .input(type({ appId: 'string', version: 'string', developerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsAppIdVersionsVersion: t.procedure
    .input(
      type({
        appId: 'string',
        version: 'string',
        developerId: 'string',
        'name?': 'string',
        'type?': 'string',
        'model?': 'string',
        'customData?': 'string',
        'attributes?': 'string',
        'restrict?': 'string',
        'allow?': 'string',
        'access?': 'string',
        'approvalRequired?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdVersionsVersionStatus: t.procedure
    .input(
      type({
        appId: 'string',
        version: 'number.integer',
        'developerId?': 'string',
        'status?': "'inReview' | 'approved' | 'suspended' | 'rejected'",
        'modifiedBy?': "'developer' | 'administrator'",
        'reason?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
