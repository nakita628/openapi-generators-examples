import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BuildStatusSchema, MemberSchema, SiteSchema, SiteSetupSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getAccountIdBuildsStatus: t.procedure
    .input(type({ account_id: 'string' }))
    .output(type(BuildStatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSlugSites: t.procedure
    .input(
      type({
        'name?': 'string',
        account_slug: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SiteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSlugSites: t.procedure
    .input(type({ 'configure_dns?': 'boolean', account_slug: 'string', body: SiteSetupSchema }))
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSlugMembers: t.procedure
    .input(type({ account_slug: 'string' }))
    .output(type(MemberSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSlugMembers: t.procedure
    .input(
      type({
        account_slug: 'string',
        'role?': "'Owner' | 'Developer' | 'Billing Admin' | 'Reviewer'",
        'email?': 'string',
      }),
    )
    .output(type(MemberSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSlugMembersMemberId: t.procedure
    .input(type({ account_slug: 'string', member_id: 'string' }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountSlugMembersMemberId: t.procedure
    .input(
      type({
        account_slug: 'string',
        member_id: 'string',
        'role?': "'Owner' | 'Developer' | 'Billing Admin' | 'Reviewer'",
        'site_access?': "'all' | 'none' | 'selected'",
        'site_ids?': 'string[]',
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountSlugMembersMemberId: t.procedure
    .input(type({ account_slug: 'string', member_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
