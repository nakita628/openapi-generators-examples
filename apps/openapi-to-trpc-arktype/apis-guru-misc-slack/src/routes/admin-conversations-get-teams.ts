import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, DefsTeamSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsGetTeamsRouter = t.router({
  getAdminConversationsGetTeams: t.procedure
    .input(type({ channel_id: 'string', 'cursor?': 'string', 'limit?': 'number.integer' }))
    .output(
      type({
        ok: DefsOkTrueSchema,
        'response_metadata?': type({ next_cursor: 'string', '+': 'reject' }),
        team_ids: type(DefsTeamSchema).array(),
        '+': 'reject',
      }).describe('Schema for successful response of admin.conversations.getTeams'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
