import { initTRPC, TRPCError } from '@trpc/server'
import {
  DetectDominantLanguageRequestSchema,
  DetectDominantLanguageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectDominantLanguageRouter = t.router({
  postXAmzTargetComprehend20171127DetectDominantLanguage: t.procedure
    .input(DetectDominantLanguageRequestSchema)
    .output(DetectDominantLanguageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
