import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OIDCAuthProviderListResponseSchema, OIDCAuthProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const oidcAuthProvidersRouter = t.router({
  getOidcAuthProviders: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
      }),
    )
    .output(OIDCAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOidcAuthProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(OIDCAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
