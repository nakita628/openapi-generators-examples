import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, DefsUserIdSchema, ObjsPagingSchema } from '../components'

const t = initTRPC.create()

export const teamAccessLogsRouter = t.router({
  getTeamAccessLogs: t.procedure
    .input(type({ token: 'string', 'before?': 'string', 'count?': 'string', 'page?': 'string' }))
    .output(
      type({
        logins: type(
          type(
            type({
              count: 'number.integer',
              country: 'string | null',
              date_first: 'number.integer',
              date_last: 'number.integer',
              ip: 'string | null',
              isp: 'string | null',
              region: 'string | null',
              user_agent: 'string',
              user_id: DefsUserIdSchema,
              username: 'string',
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema,
        '+': 'reject',
      }).describe('Schema for successful response from team.accessLogs method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
