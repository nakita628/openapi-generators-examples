import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure
    .output(
      type({
        'authenticators?': type({
          'installed?': 'string[]',
          'configured?': 'string[]',
          'enabled?': 'string[]',
        }),
        'configuration?': type({}),
        'role?': 'string',
        'container?': 'string',
        'release?': 'string',
        'version?': 'string',
        'services?': type({}),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
