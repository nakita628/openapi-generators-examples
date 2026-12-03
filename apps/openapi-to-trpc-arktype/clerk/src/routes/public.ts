import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicInterstitial: t.procedure
    .input(
      type({
        'frontendApi?': 'string',
        'frontend_api?': 'string',
        'publishable_key?': 'string',
        'proxy_url?': 'string',
        'domain?': 'string',
        'sign_in_url?': 'string',
        'use_domain_for_script?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
