import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateS3ResourcesRequestSchema, AssociateS3ResourcesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceAssociateS3ResourcesRouter = t.router({
  postXAmzTargetMacieServiceAssociateS3Resources: t.procedure
    .input(AssociateS3ResourcesRequestSchema)
    .output(AssociateS3ResourcesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
