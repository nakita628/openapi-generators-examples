import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const typebotsRouter = t.router({
  getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName: t.procedure
    .input(type({ typebotId: 'string', resultId: 'string', blockId: 'string', fileName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTypebotsTypebotIdWhatsappMediaMediaId: t.procedure
    .input(type({ typebotId: 'string', mediaId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTypebotsTypebotIdWhatsappMediaPreviewMediaId: t.procedure
    .input(type({ typebotId: 'string', mediaId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
