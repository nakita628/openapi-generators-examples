import { initTRPC, TRPCError } from '@trpc/server'
import { DiscoverInputSchemaRequestSchema, DiscoverInputSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DiscoverInputSchemaRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814DiscoverInputSchema: t.procedure
    .input(DiscoverInputSchemaRequestSchema)
    .output(DiscoverInputSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
