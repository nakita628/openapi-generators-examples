import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema, ObjsMessageSchema } from '../components'

const t = initTRPC.create()

export const chatPostMessageRouter = t.router({
  postChatPostMessage: t.procedure
    .output(
      type({
        channel: DefsChannelSchema,
        message: ObjsMessageSchema,
        ok: DefsOkTrueSchema,
        ts: DefsTsSchema,
        '+': 'reject',
      }).describe('Schema for successful response of chat.postMessage method'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
