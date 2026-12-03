import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConversationRecapResponseSchema } from '../components'

const t = initTRPC.create()

export const notetakerRouter = t.router({
  getNotetaker202609ConversationRecapObjectTypeIdObjectId: t.procedure
    .input(type({ objectId: 'string', objectTypeId: 'string' }))
    .output(ConversationRecapResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
