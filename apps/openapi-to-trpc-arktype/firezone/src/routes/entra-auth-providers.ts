import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntraAuthProviderListResponseSchema, EntraAuthProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const entraAuthProvidersRouter = t.router({
  getEntraAuthProviders: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
      }),
    )
    .output(EntraAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntraAuthProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(EntraAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
