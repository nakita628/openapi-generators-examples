import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDocumentDefaultVersionRequestSchema,
  UpdateDocumentDefaultVersionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateDocumentDefaultVersionRouter = t.router({
  postXAmzTargetAmazonSSMUpdateDocumentDefaultVersion: t.procedure
    .input(UpdateDocumentDefaultVersionRequestSchema)
    .output(UpdateDocumentDefaultVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
