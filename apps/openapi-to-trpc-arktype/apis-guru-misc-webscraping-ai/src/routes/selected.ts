import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const selectedRouter = t.router({
  getSelected: t.procedure
    .input(
      type({
        'selector?': 'string',
        url: 'string',
        'headers?': type({ '[string]': 'string' }),
        'timeout?': 'number.integer >= 1 & number.integer <= 30000',
        'js?': 'boolean',
        'js_timeout?': 'number.integer >= 1 & number.integer <= 20000',
        'proxy?': "'datacenter' | 'residential'",
        'country?': "'us' | 'gb' | 'de' | 'it' | 'fr' | 'ca' | 'es' | 'ru' | 'jp' | 'kr'",
        'device?': "'desktop' | 'mobile' | 'tablet'",
        'error_on_404?': 'boolean',
        'error_on_redirect?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
