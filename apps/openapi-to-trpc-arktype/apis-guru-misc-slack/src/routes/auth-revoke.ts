import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const authRevokeRouter = t.router({
  getAuthRevoke: t.procedure
    .input(type({ token: 'string', 'test?': 'boolean' }))
    .output(
      type({ ok: DefsOkTrueSchema, revoked: 'boolean', '+': 'reject' }).describe(
        'Schema for successful response from auth.revoke method',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
