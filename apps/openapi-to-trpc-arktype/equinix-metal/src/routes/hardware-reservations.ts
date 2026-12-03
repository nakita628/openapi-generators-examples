import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HardwareReservationSchema } from '../components'

const t = initTRPC.create()

export const hardwareReservationsRouter = t.router({
  getHardwareReservationsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(HardwareReservationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareReservationsIdActivate: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'description?': 'string',
      }),
    )
    .output(HardwareReservationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareReservationsIdMove: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'project_id?': 'string.uuid',
      }),
    )
    .output(HardwareReservationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
