import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsChannelIdSchema, DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatScheduledMessagesListRouter = t.router({
  getChatScheduledMessagesList: t.procedure
    .input(
      type({
        'channel?': 'string',
        'latest?': 'number',
        'oldest?': 'number',
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        ok: DefsOkTrueSchema,
        response_metadata: type({ next_cursor: 'string', '+': 'reject' }),
        scheduled_messages: type(
          type({
            channel_id: DefsChannelIdSchema,
            date_created: 'number.integer',
            id: type('string').and(/^[Q][A-Z0-9]{8,}$/),
            post_at: 'number.integer',
            'text?': 'string',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }).describe('Schema for successful response from chat.scheduledMessages.list method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
