import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteRouteTableRouter = t.router({
  getActionDeleteRouteTable: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        RouteTableId: 'string',
        Action: "'DeleteRouteTable'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteRouteTable: t.procedure
    .input(type({ Action: "'DeleteRouteTable'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
