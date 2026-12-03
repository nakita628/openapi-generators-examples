import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const appsPermissionsRequestRouter = t.router({
  getAppsPermissionsRequest: t.procedure
    .input(type({ token: 'string', scopes: 'string', trigger_id: 'string' }))
    .output(
      type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response from apps.permissions.request method',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
