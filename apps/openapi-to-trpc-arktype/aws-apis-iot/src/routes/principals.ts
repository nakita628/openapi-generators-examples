import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPrincipalThingsResponseSchema } from '../components'

const t = initTRPC.create()

export const principalsRouter = t.router({
  getPrincipalsThingsXAmznPrincipal: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListPrincipalThingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
