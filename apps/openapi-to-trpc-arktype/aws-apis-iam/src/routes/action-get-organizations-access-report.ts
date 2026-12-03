import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetOrganizationsAccessReportRouter = t.router({
  getActionGetOrganizationsAccessReport: t.procedure
    .input(
      type({
        JobId: type('string').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
        'MaxItems?': 'number.integer >= 1 & number.integer <= 1000',
        'Marker?': type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
        'SortKey?':
          "'SERVICE_NAMESPACE_ASCENDING' | 'SERVICE_NAMESPACE_DESCENDING' | 'LAST_AUTHENTICATED_TIME_ASCENDING' | 'LAST_AUTHENTICATED_TIME_DESCENDING'",
        Action: "'GetOrganizationsAccessReport'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetOrganizationsAccessReport: t.procedure
    .input(type({ Action: "'GetOrganizationsAccessReport'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
