import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateInstanceMetadataOptionsRequestSchema,
  UpdateInstanceMetadataOptionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateInstanceMetadataOptionsRouter = t.router({
  postXAmzTargetLightsail20161128UpdateInstanceMetadataOptions: t.procedure
    .input(UpdateInstanceMetadataOptionsRequestSchema)
    .output(UpdateInstanceMetadataOptionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
