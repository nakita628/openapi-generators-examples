import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SelectedAreasSchema } from '../components'

const t = initTRPC.create()

export const selectedMultipleRouter = t.router({
  getSelectedMultiple: t.procedure
    .input(
      type({
        'selectors?': 'string[]',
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
    .output(SelectedAreasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
