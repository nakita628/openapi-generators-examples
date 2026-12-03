import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

const t = initTRPC.create()

export const usersInfoRouter = t.router({
  getUsersInfo: t.procedure
    .input(type({ token: 'string', 'include_locale?': 'boolean', 'user?': 'string' }))
    .output(
      type({ ok: DefsOkTrueSchema, user: ObjsUserSchema, '+': 'delete' }).describe(
        'Schema for successful response from users.info method',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
