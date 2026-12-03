import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsGetConversationPrefsRouter = t.router({
  getAdminConversationsGetConversationPrefs: t.procedure
    .input(type({ channel_id: 'string' }))
    .output(
      type({
        ok: DefsOkTrueSchema,
        'prefs?': type({
          'can_thread?': type({ 'type?': 'string[]', 'user?': 'string[]' }),
          'who_can_post?': type({ 'type?': 'string[]', 'user?': 'string[]' }),
        }),
        '+': 'reject',
      }).describe('Schema for successful response of admin.conversations.getConversationPrefs'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
