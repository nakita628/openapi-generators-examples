import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure
    .output(
      type({
        'authenticators?': type({
          'configured?': 'string[]',
          'enabled?': 'string[]',
          'installed?': 'string[]',
        }),
        'configuration?': type({}),
        'container?': 'string',
        'release?': 'string',
        'role?': 'string',
        'services?': type({}),
        'version?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
