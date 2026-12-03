import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const usersGetPresenceRouter = t.router({
  getUsersGetPresence: t.procedure
    .input(type({ token: 'string', 'user?': 'string' }))
    .output(
      type({
        'auto_away?': 'boolean',
        'connection_count?': 'number.integer',
        'last_activity?': 'number.integer',
        'manual_away?': 'boolean',
        ok: DefsOkTrueSchema,
        'online?': 'boolean',
        presence: 'string',
        '+': 'delete',
      }).describe(
        'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
