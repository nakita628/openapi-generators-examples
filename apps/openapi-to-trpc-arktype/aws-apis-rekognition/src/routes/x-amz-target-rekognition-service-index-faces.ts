import { initTRPC, TRPCError } from '@trpc/server'
import { IndexFacesRequestSchema, IndexFacesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceIndexFacesRouter = t.router({
  postXAmzTargetRekognitionServiceIndexFaces: t.procedure
    .input(IndexFacesRequestSchema)
    .output(IndexFacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
