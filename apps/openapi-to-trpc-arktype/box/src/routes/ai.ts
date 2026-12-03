import { initTRPC, TRPCError } from '@trpc/server'
import {
  AiAskSchema,
  AiExtractSchema,
  AiExtractStructuredResponseSchema,
  AiExtractStructuredSchema,
  AiResponseFullSchema,
  AiResponseSchema,
  AiTextGenSchema,
} from '../components'

const t = initTRPC.create()

export const aiRouter = t.router({
  postAiAsk: t.procedure
    .input(AiAskSchema)
    .output(AiResponseFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiTextGen: t.procedure
    .input(AiTextGenSchema)
    .output(AiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiExtract: t.procedure
    .input(AiExtractSchema)
    .output(AiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiExtractStructured: t.procedure
    .input(AiExtractStructuredSchema)
    .output(AiExtractStructuredResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
