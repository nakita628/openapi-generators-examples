import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FleetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteFleetsRouter = t.router({
  getActionDeleteFleets: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        FleetId: type(FleetIdSchema).array(),
        TerminateInstances: 'boolean',
        Action: "'DeleteFleets'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteFleets: t.procedure
    .input(type({ Action: "'DeleteFleets'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
