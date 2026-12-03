import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteLaunchTemplateVersionsRouter = t.router({
  getActionDeleteLaunchTemplateVersions: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'LaunchTemplateId?': 'string',
        'LaunchTemplateName?': type('string')
          .and(/[a-zA-Z0-9\(\)\.\-\/_]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        LaunchTemplateVersion: type(type(StringSchema).and('unknown')).array(),
        Action: "'DeleteLaunchTemplateVersions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLaunchTemplateVersions: t.procedure
    .input(type({ Action: "'DeleteLaunchTemplateVersions'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
