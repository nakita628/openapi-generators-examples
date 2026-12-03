import { initTRPC, TRPCError } from '@trpc/server'
import { CreateBlueprintRequestSchema, CreateBlueprintResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateBlueprintRouter = t.router({
  postXAmzTargetAWSGlueCreateBlueprint: t.procedure
    .input(CreateBlueprintRequestSchema)
    .output(CreateBlueprintResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
