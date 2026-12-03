import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReservationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteQueuedReservedInstancesRouter = t.router({
  getActionDeleteQueuedReservedInstances: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ReservedInstancesId: type(type(type(ReservationIdSchema).and('unknown')).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
        Action: "'DeleteQueuedReservedInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteQueuedReservedInstances: t.procedure
    .input(type({ Action: "'DeleteQueuedReservedInstances'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
