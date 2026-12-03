import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageReactionEntitySchema } from '../components'

const t = initTRPC.create()

export const messageReactionsRouter = t.router({
  getMessageReactions: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        message_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(MessageReactionEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageReactions: t.procedure.output(MessageReactionEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMessageReactionsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MessageReactionEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessageReactionsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
