import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getemailinfoRouter = t.router({
  getGetemailinfo: t.procedure
    .input(type({ license: 'string', email: 'string' }))
    .output(
      type({
        'Code?': 'string',
        'Credits?': 'string',
        'Email?': 'string',
        'Geolocation?': 'string',
        'Info?': 'string',
        'IsDisposable?': 'string',
        'IsEducational?': 'string',
        'IsGeneric?': 'string',
        'IsGovernment?': 'string',
        'IsOrganizational?': 'string',
        'IsVulgar?': 'string',
        'Response?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
