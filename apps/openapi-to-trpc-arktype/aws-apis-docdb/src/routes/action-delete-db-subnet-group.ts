import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDBSubnetGroupRouter = t.router({
  getActionDeleteDBSubnetGroup: t.procedure
    .input(
      type({
        DBSubnetGroupName: 'string',
        Action: "'DeleteDBSubnetGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBSubnetGroup: t.procedure
    .input(type({ Action: "'DeleteDBSubnetGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
