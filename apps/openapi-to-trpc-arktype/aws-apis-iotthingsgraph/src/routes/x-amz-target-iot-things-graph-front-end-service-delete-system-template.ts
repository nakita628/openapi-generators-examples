import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteSystemTemplateRequestSchema,
  DeleteSystemTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplate: t.procedure
    .input(DeleteSystemTemplateRequestSchema)
    .output(DeleteSystemTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
