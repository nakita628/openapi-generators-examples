import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EndpointGetAutocompletesSchema } from '../components'

const t = initTRPC.create()

export const autocompletesRouter = t.router({
  getAutocompletes: t.procedure
    .input(type({ 'query?': 'string' }))
    .output(EndpointGetAutocompletesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
