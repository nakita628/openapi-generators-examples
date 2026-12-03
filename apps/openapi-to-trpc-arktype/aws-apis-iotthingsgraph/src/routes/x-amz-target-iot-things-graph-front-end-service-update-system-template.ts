import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateSystemTemplateRequestSchema,
  UpdateSystemTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplate: t.procedure
    .input(UpdateSystemTemplateRequestSchema)
    .output(UpdateSystemTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
