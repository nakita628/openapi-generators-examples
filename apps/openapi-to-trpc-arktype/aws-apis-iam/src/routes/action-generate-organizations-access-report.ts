import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGenerateOrganizationsAccessReportRouter = t.router({
  getActionGenerateOrganizationsAccessReport: t.procedure
    .input(
      type({
        EntityPath: type('string')
          .and(/^o-[0-9a-z]{10,32}\/r-[0-9a-z]{4,32}[0-9a-z-\/]*/)
          .narrow((data, ctx) => [...data].length >= 19 || ctx.mustBe('at least 19 characters'))
          .narrow((data, ctx) => [...data].length <= 427 || ctx.mustBe('at most 427 characters')),
        'OrganizationsPolicyId?': type('string').and(/^p-[0-9a-zA-Z_]{8,128}$/),
        Action: "'GenerateOrganizationsAccessReport'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGenerateOrganizationsAccessReport: t.procedure
    .input(type({ Action: "'GenerateOrganizationsAccessReport'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
