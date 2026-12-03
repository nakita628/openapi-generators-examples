import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyLaunchTemplateRouter = t.router({
  getActionModifyLaunchTemplate: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'ClientToken?': 'string',
        'LaunchTemplateId?': 'string',
        'LaunchTemplateName?': type('string')
          .and(/[a-zA-Z0-9\(\)\.\-\/_]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'SetDefaultVersion?': 'string',
        Action: "'ModifyLaunchTemplate'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyLaunchTemplate: t.procedure
    .input(type({ Action: "'ModifyLaunchTemplate'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
