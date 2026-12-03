import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VersionLabelSchema } from '../components'

const t = initTRPC.create()

export const ActionComposeEnvironmentsRouter = t.router({
  getActionComposeEnvironments: t.procedure
    .input(
      type({
        'ApplicationName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'GroupName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'VersionLabels?': type(VersionLabelSchema).array(),
        Action: "'ComposeEnvironments'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionComposeEnvironments: t.procedure
    .input(type({ Action: "'ComposeEnvironments'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
