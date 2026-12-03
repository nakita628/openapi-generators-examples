import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MaintenanceWindowSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const maintenanceWindowsRouter = t.router({
  getMaintenanceWindows: t.procedure
    .input(
      type({
        'query?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'team_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'service_ids[]?': 'string[]',
        'include[]?': "'teams' | 'services' | 'users'",
        'filter?': "'past' | 'future' | 'ongoing' | 'open' | 'all'",
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({ maintenance_windows: type(MaintenanceWindowSchema).array() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMaintenanceWindows: t.procedure
    .input(type({ maintenance_window: MaintenanceWindowSchema }))
    .output(type({ maintenance_window: MaintenanceWindowSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMaintenanceWindowsId: t.procedure
    .input(type({ id: 'string', 'include[]?': "'teams' | 'services' | 'users'" }))
    .output(type({ maintenance_window: MaintenanceWindowSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMaintenanceWindowsId: t.procedure
    .input(type({ id: 'string', maintenance_window: MaintenanceWindowSchema }))
    .output(type({ maintenance_window: MaintenanceWindowSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceWindowsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
