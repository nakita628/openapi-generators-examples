import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCachediSCSIVolumesInputSchema,
  DescribeCachediSCSIVolumesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumes: t.procedure
    .input(DescribeCachediSCSIVolumesInputSchema)
    .output(DescribeCachediSCSIVolumesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
