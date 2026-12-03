import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LogicalResourceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteStackRouter = t.router({
  getActionDeleteStack: t.procedure
    .input(
      type({
        StackName: 'string',
        'RetainResources?': type(LogicalResourceIdSchema).array(),
        'RoleARN?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: "'DeleteStack'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteStack: t.procedure
    .input(type({ Action: "'DeleteStack'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
