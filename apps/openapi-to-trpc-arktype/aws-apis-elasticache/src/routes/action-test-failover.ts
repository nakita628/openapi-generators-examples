import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionTestFailoverRouter = t.router({
  getActionTestFailover: t.procedure
    .input(
      type({
        ReplicationGroupId: 'string',
        NodeGroupId: type('string')
          .and(/\d+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters')),
        Action: "'TestFailover'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTestFailover: t.procedure
    .input(type({ Action: "'TestFailover'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
