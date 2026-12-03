import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateRelationalDatabaseSnapshotRequestSchema,
  CreateRelationalDatabaseSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshot: t.procedure
    .input(CreateRelationalDatabaseSnapshotRequestSchema)
    .output(CreateRelationalDatabaseSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
