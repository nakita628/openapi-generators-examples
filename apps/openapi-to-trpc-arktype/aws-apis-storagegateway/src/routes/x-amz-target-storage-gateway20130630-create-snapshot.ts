import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSnapshotInputSchema, CreateSnapshotOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateSnapshotRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateSnapshot: t.procedure
    .input(CreateSnapshotInputSchema)
    .output(CreateSnapshotOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
