import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AiCallResponseSchema, RegisterFinVoiceCallRequestSchema } from '../components'

const t = initTRPC.create()

export const finVoiceRouter = t.router({
  postFinVoiceRegister: t.procedure
    .input(RegisterFinVoiceCallRequestSchema)
    .output(AiCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoiceCollectId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(AiCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoiceExternalIdExternalId: t.procedure
    .input(type({ external_id: 'string' }))
    .output(AiCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoicePhoneNumberPhoneNumber: t.procedure
    .input(type({ phone_number: 'string' }))
    .output(AiCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFinVoiceConversationConversationId: t.procedure
    .input(type({ conversation_id: 'string' }))
    .output(type(AiCallResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
