import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FormattedApiOrgPublicSchema,
  FormattedApiOrgSettingsSchema,
  FormattedOrgMembershipSchema,
  GetInstances200ResponseSchema,
  GetOrgBilledUsage200ResponseSchema,
  OrgBilledUsageHistorySchema,
  OrgMemberListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const orgsRouter = t.router({
  getOrgsOrgSlugOrIdBilledUsage: t.procedure
    .input(
      type({
        orgSlugOrId: 'string',
        month: 'number.integer',
        year: 'number.integer',
        'format?': "'csv'",
      }),
    )
    .output(GetOrgBilledUsage200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgSlugOrIdBilledUsageHistory: t.procedure
    .input(type({ orgSlugOrId: 'string' }))
    .output(OrgBilledUsageHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgSlugInstances: t.procedure
    .input(
      type({
        orgSlug: 'string',
        'cluster?': 'string',
        'direction?': "'asc' | 'desc'",
        'id?': 'number.integer',
        'idIn?': 'number.integer[]',
        'name?': 'string',
        'nameIn?': 'string[]',
        'orderBy?':
          "'id' | 'name' | 'version' | 'createdAt' | 'runningVersion' | 'billingActiveUsers' | 'billingGrafanaActiveUsers' | 'billingOnCallActiveUsers' | 'currentActiveUsers' | 'currentActiveAdminUsers' | 'currentActiveEditorUsers' | 'currentActiveViewerUsers'",
        'plan?':
          "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
        'planIn?': type(
          "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
        ).array(),
        'planNot?': 'string',
        'slug?': 'string',
        'slugIn?': 'string[]',
        'url?': 'string',
        'urlIn?': 'string[]',
      }),
    )
    .output(GetInstances200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrId: t.procedure
    .input(type({ slugOrId: 'string' }))
    .output(FormattedApiOrgPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdCheckVisibility: t.procedure.input(type({ slugOrId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgsSlugOrIdMembers: t.procedure
    .input(
      type({
        slugOrId: 'string',
        'billing?': 'string',
        'direction?': 'string',
        'orderBy?': 'string',
        'privacy?': 'string',
        'privacyIn?': 'string',
      }),
    )
    .output(OrgMemberListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsSlugOrIdMembers: t.procedure
    .input(
      type({
        slugOrId: 'string',
        'billing?': 'number.integer',
        'privacy?': 'string',
        'role?': 'string',
        'security?': 'number.integer',
        username: 'string',
      }),
    )
    .output(FormattedOrgMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdMembersUsernameOrId: t.procedure
    .input(type({ slugOrId: 'string', usernameOrId: 'string' }))
    .output(FormattedOrgMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsSlugOrIdMembersUsernameOrId: t.procedure
    .input(
      type({
        slugOrId: 'string',
        usernameOrId: 'string',
        'billing?': 'number.integer',
        'defaultOrg?': 'string',
        'privacy?': 'string',
        'role?': 'string',
        'security?': 'number.integer',
      }),
    )
    .output(FormattedOrgMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsSlugOrIdMembersUsernameOrId: t.procedure
    .input(type({ slugOrId: 'string', usernameOrId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdSettings: t.procedure
    .input(type({ slugOrId: 'string' }))
    .output(FormattedApiOrgSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsSlugOrIdSettings: t.procedure
    .input(
      type({
        slugOrId: 'string',
        'aiDataSharingOptOut?': 'boolean | null',
        'allowedInviteDomains?': 'string | null',
        'disableTokenExpirationEmails?': 'boolean | null',
        'maxTokenExpirationDays?': 'number.integer | null',
        'mfaAdminRecoveryOnly?': 'boolean | null',
        'mfaRequired?': 'boolean | null',
      }),
    )
    .output(FormattedApiOrgSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
