import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatUpdateRouter = t.router({
  postChatUpdate: t.procedure
    .output(
      type({
        channel: 'string',
        message: type({
          'attachments?': type(type({})).array(),
          'blocks?': type({}),
          text: 'string',
        }),
        ok: DefsOkTrueSchema,
        text: 'string',
        ts: 'string',
        '+': 'reject',
      }).describe('Schema for successful response of chat.update method'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
