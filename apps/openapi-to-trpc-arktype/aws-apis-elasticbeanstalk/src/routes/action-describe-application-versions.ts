import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VersionLabelSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeApplicationVersionsRouter = t.router({
  getActionDescribeApplicationVersions: t.procedure
    .input(
      type({
        'ApplicationName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'VersionLabels?': type(VersionLabelSchema).array(),
        'MaxRecords?': 'number.integer >= 1 & number.integer <= 1000',
        'NextToken?': 'string',
        Action: "'DescribeApplicationVersions'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeApplicationVersions: t.procedure
    .input(type({ Action: "'DescribeApplicationVersions'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
