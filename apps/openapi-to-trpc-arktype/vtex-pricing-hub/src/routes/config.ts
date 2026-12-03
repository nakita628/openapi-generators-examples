import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const configRouter = t.router({
  putConfig: t.procedure
    .input(
      type({
        'an?': 'string',
        'active?': type('boolean').describe(
          'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
        ),
        appName: type('string').describe(
          'Name of the app that communicates with the external pricing source',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
