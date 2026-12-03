import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StackStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionListStacksRouter = t.router({
  getActionListStacks: t.procedure
    .input(
      type({
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'StackStatusFilter?': type(StackStatusSchema).array(),
        Action: "'ListStacks'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStacks: t.procedure
    .input(type({ 'NextToken?': 'string', Action: "'ListStacks'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
