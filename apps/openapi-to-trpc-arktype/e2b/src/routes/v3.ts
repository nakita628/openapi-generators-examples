import { initTRPC, TRPCError } from '@trpc/server'
import { TemplateBuildRequestV3Schema, TemplateRequestResponseV3Schema } from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3Templates: t.procedure
    .input(TemplateBuildRequestV3Schema)
    .output(TemplateRequestResponseV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
