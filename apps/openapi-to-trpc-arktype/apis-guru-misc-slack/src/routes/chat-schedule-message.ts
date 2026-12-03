import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DefsBotIdSchema,
  DefsChannelSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
  ObjsBotProfileSchema,
} from '../components'

const t = initTRPC.create()

export const chatScheduleMessageRouter = t.router({
  postChatScheduleMessage: t.procedure
    .output(
      type({
        channel: DefsChannelSchema,
        message: type({
          bot_id: DefsBotIdSchema,
          'bot_profile?': ObjsBotProfileSchema,
          team: DefsTeamSchema,
          text: 'string',
          type: 'string',
          user: DefsUserIdSchema,
          'username?': 'string',
          '+': 'reject',
        }),
        ok: DefsOkTrueSchema,
        post_at: 'number.integer',
        scheduled_message_id: type('string').and(/^[Q][A-Z0-9]{8,}$/),
        '+': 'reject',
      }).describe('Schema for successful response of chat.scheduleMessage method'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
