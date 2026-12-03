import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OktaAuthProviderListResponseSchema, OktaAuthProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const oktaAuthProvidersRouter = t.router({
  getOktaAuthProviders: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
      }),
    )
    .output(OktaAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOktaAuthProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(OktaAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
