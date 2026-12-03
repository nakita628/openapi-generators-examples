import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListVolumeRecoveryPointsInputSchema,
  ListVolumeRecoveryPointsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListVolumeRecoveryPointsRouter = t.router({
  postXAmzTargetStorageGateway20130630ListVolumeRecoveryPoints: t.procedure
    .input(ListVolumeRecoveryPointsInputSchema)
    .output(ListVolumeRecoveryPointsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
