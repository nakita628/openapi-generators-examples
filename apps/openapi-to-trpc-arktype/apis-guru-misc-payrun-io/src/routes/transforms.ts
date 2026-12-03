import { initTRPC, TRPCError } from '@trpc/server'
import { LinkCollectionSchema, LinkSchema, TransformDefinitionSchema } from '../components'

const t = initTRPC.create()

export const TransformsRouter = t.router({
  getTransforms: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTransforms: t.procedure
    .input(TransformDefinitionSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
