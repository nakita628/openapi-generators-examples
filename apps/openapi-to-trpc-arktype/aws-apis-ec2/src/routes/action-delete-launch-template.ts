import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteLaunchTemplateRouter = t.router({
  getActionDeleteLaunchTemplate: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'LaunchTemplateId?': 'string',
        'LaunchTemplateName?': type('string')
          .and(/[a-zA-Z0-9\(\)\.\-\/_]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: "'DeleteLaunchTemplate'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLaunchTemplate: t.procedure
    .input(type({ Action: "'DeleteLaunchTemplate'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
