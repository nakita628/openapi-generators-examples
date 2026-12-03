import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateSnapshotScheduleInputSchema,
  UpdateSnapshotScheduleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateSnapshotScheduleRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateSnapshotSchedule: t.procedure
    .input(UpdateSnapshotScheduleInputSchema)
    .output(UpdateSnapshotScheduleOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
