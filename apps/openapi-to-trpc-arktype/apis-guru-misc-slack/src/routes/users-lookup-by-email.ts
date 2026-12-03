import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

const t = initTRPC.create()

export const usersLookupByEmailRouter = t.router({
  getUsersLookupByEmail: t.procedure
    .input(type({ token: 'string', email: 'string' }))
    .output(
      type({ ok: DefsOkTrueSchema, user: ObjsUserSchema, '+': 'delete' }).describe(
        'Schema for successful response from users.lookupByEmail method',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
