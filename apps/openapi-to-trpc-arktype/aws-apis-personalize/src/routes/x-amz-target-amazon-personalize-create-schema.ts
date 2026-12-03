import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSchemaRequestSchema, CreateSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateSchemaRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateSchema: t.procedure
    .input(CreateSchemaRequestSchema)
    .output(CreateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
