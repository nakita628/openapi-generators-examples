import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EnvironmentIdSchema, EnvironmentNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEnvironmentsRouter = t.router({
  getActionDescribeEnvironments: t.procedure
    .input(
      type({
        'ApplicationName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'VersionLabel?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'EnvironmentIds?': type(EnvironmentIdSchema).array(),
        'EnvironmentNames?': type(EnvironmentNameSchema).array(),
        'IncludeDeleted?': 'boolean',
        'IncludedDeletedBackTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'MaxRecords?': 'number.integer >= 1 & number.integer <= 1000',
        'NextToken?': 'string',
        Action: "'DescribeEnvironments'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironments: t.procedure
    .input(type({ Action: "'DescribeEnvironments'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
