import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteSubnetCidrReservationRouter = t.router({
  getActionDeleteSubnetCidrReservation: t.procedure
    .input(
      type({
        SubnetCidrReservationId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteSubnetCidrReservation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSubnetCidrReservation: t.procedure
    .input(type({ Action: "'DeleteSubnetCidrReservation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
