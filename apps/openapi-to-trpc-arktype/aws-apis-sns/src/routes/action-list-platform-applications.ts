import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListPlatformApplicationsRouter = t.router({
  getActionListPlatformApplications: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        Action: "'ListPlatformApplications'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPlatformApplications: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        Action: "'ListPlatformApplications'",
        Version: "'2010-03-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
