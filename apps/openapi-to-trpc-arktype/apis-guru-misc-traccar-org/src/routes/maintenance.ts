import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MaintenanceSchema } from '../components'

const t = initTRPC.create()

export const maintenanceRouter = t.router({
  getMaintenance: t.procedure
    .input(
      type({
        'all?': 'boolean',
        'userId?': 'number.integer',
        'deviceId?': 'number.integer',
        'groupId?': 'number.integer',
        'refresh?': 'boolean',
      }),
    )
    .output(type(MaintenanceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMaintenance: t.procedure
    .input(MaintenanceSchema)
    .output(MaintenanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMaintenanceId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'attributes?': type({}),
        'name?': 'string',
        'period?': 'number',
        'start?': 'number',
        'type?': 'string',
      }),
    )
    .output(MaintenanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
