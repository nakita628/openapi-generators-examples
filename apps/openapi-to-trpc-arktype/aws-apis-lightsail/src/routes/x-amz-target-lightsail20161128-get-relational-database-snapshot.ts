import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRelationalDatabaseSnapshotRequestSchema,
  GetRelationalDatabaseSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshot: t.procedure
    .input(GetRelationalDatabaseSnapshotRequestSchema)
    .output(GetRelationalDatabaseSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
