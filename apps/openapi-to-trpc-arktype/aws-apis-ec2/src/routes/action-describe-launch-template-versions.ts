import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLaunchTemplateVersionsRouter = t.router({
  getActionDescribeLaunchTemplateVersions: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'LaunchTemplateId?': 'string',
        'LaunchTemplateName?': type('string')
          .and(/[a-zA-Z0-9\(\)\.\-\/_]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'LaunchTemplateVersion?': type(type(StringSchema).and('unknown')).array(),
        'MinVersion?': 'string',
        'MaxVersion?': 'string',
        'NextToken?': 'string',
        'MaxResults?': 'number.integer',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'ResolveAlias?': 'boolean',
        Action: "'DescribeLaunchTemplateVersions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLaunchTemplateVersions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeLaunchTemplateVersions'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
