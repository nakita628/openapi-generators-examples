import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CompletedThirdPartyCallRequestSchema,
  CompletedThirdPartyCallResponseSchema,
  TranscriptCreateRequestSchema,
  TranscriptCreateResponseSchema,
  TranscriptResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  postCrmExtensionsCalling202609InboundCall: t.procedure
    .input(CompletedThirdPartyCallRequestSchema)
    .output(CompletedThirdPartyCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCalling202609Transcripts: t.procedure
    .input(TranscriptCreateRequestSchema)
    .output(TranscriptCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCalling202609TranscriptsTranscriptId: t.procedure
    .input(type({ transcriptId: 'string' }))
    .output(TranscriptResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCalling202609TranscriptsTranscriptId: t.procedure
    .input(type({ transcriptId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
