import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const appsUninstallRouter = t.router({
  getAppsUninstall: t.procedure
    .input(type({ 'token?': 'string', 'client_id?': 'string', 'client_secret?': 'string' }))
    .output(
      type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response from apps.uninstall method',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
