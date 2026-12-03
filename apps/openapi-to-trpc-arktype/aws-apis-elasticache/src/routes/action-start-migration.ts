import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomerNodeEndpointSchema } from '../components'

const t = initTRPC.create()

export const ActionStartMigrationRouter = t.router({
  getActionStartMigration: t.procedure
    .input(
      type({
        ReplicationGroupId: 'string',
        CustomerNodeEndpointList: type(CustomerNodeEndpointSchema).array(),
        Action: "'StartMigration'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartMigration: t.procedure
    .input(type({ Action: "'StartMigration'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
