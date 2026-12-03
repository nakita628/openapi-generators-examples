import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteSnapshotScheduleInputSchema,
  DeleteSnapshotScheduleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteSnapshotScheduleRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteSnapshotSchedule: t.procedure
    .input(DeleteSnapshotScheduleInputSchema)
    .output(DeleteSnapshotScheduleOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
