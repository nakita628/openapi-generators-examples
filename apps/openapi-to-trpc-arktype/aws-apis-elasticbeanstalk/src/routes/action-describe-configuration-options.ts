import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OptionSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeConfigurationOptionsRouter = t.router({
  getActionDescribeConfigurationOptions: t.procedure
    .input(
      type({
        'ApplicationName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'TemplateName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'SolutionStackName?': 'string',
        'PlatformArn?': 'string',
        'Options?': type(OptionSpecificationSchema).array(),
        Action: "'DescribeConfigurationOptions'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeConfigurationOptions: t.procedure
    .input(type({ Action: "'DescribeConfigurationOptions'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
