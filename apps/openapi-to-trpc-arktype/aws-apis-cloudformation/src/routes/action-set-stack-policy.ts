import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetStackPolicyRouter = t.router({
  getActionSetStackPolicy: t.procedure
    .input(
      type({
        StackName: 'string',
        'StackPolicyBody?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'StackPolicyURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters')),
        Action: "'SetStackPolicy'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetStackPolicy: t.procedure
    .input(type({ Action: "'SetStackPolicy'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
