import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, DefsTeamSchema } from '../components'

const t = initTRPC.create()

export const migrationExchangeRouter = t.router({
  getMigrationExchange: t.procedure
    .input(type({ token: 'string', users: 'string', 'team_id?': 'string', 'to_old?': 'boolean' }))
    .output(
      type({
        enterprise_id: 'string',
        'invalid_user_ids?': 'string[]',
        ok: DefsOkTrueSchema,
        team_id: DefsTeamSchema,
        'user_id_map?': 'unknown',
        '+': 'delete',
      }).describe('Schema for successful response from migration.exchange method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
