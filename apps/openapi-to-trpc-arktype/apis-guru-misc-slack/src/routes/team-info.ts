import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsTeamSchema } from '../components'

const t = initTRPC.create()

export const teamInfoRouter = t.router({
  getTeamInfo: t.procedure
    .input(type({ token: 'string', 'team?': 'string' }))
    .output(
      type({ ok: DefsOkTrueSchema, team: ObjsTeamSchema, '+': 'reject' }).describe(
        'Schema for successful response from team.info method',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
