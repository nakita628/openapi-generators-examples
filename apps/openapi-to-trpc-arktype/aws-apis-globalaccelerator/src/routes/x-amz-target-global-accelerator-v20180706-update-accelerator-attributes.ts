import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateAcceleratorAttributesRequestSchema,
  UpdateAcceleratorAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributes: t.procedure
    .input(UpdateAcceleratorAttributesRequestSchema)
    .output(UpdateAcceleratorAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
