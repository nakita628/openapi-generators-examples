import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, LaunchTemplateIdSchema, LaunchTemplateNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLaunchTemplatesRouter = t.router({
  getActionDescribeLaunchTemplates: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'LaunchTemplateId?': type(type(LaunchTemplateIdSchema).and('unknown')).array(),
        'LaunchTemplateName?': type(type(LaunchTemplateNameSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 200',
        Action: "'DescribeLaunchTemplates'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLaunchTemplates: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeLaunchTemplates'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
