import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReservationIdSchema, ReservedInstancesConfigurationSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyReservedInstancesRouter = t.router({
  getActionModifyReservedInstances: t.procedure
    .input(
      type({
        ReservedInstancesId: type(type(ReservationIdSchema).and('unknown')).array(),
        'ClientToken?': 'string',
        ReservedInstancesConfigurationSetItemType: type(
          type(ReservedInstancesConfigurationSchema).and('unknown'),
        ).array(),
        Action: "'ModifyReservedInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyReservedInstances: t.procedure
    .input(type({ Action: "'ModifyReservedInstances'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
