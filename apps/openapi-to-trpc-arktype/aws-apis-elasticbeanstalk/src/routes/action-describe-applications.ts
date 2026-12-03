import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApplicationNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeApplicationsRouter = t.router({
  getActionDescribeApplications: t.procedure
    .input(
      type({
        'ApplicationNames?': type(ApplicationNameSchema).array(),
        Action: "'DescribeApplications'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeApplications: t.procedure
    .input(type({ Action: "'DescribeApplications'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
