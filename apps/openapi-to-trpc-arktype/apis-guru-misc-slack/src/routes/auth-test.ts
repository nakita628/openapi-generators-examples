import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsBotIdSchema, DefsOkTrueSchema, DefsTeamSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const authTestRouter = t.router({
  getAuthTest: t.procedure
    .output(
      type({
        'bot_id?': DefsBotIdSchema,
        'is_enterprise_install?': 'boolean',
        ok: DefsOkTrueSchema,
        team: 'string',
        team_id: DefsTeamSchema,
        url: 'string',
        user: 'string',
        user_id: DefsUserIdSchema,
        '+': 'reject',
      }).describe('Schema for successful response auth.test method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
