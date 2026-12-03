import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const queryExtensionRouter = t.router({
  getQueryExtension: t.procedure
    .input(
      type({
        extension: "'atom' | 'rss' | 'html' | 'json'",
        q: 'string',
        'start?': 'number',
        'count?': 'number',
        'subdomains?': 'string',
        'inUrlPrefixes?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
