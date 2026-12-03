import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const phenotypeRouter = t.router({
  getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermString: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        refRgdId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        termString: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhenotypePhenominerChartSpeciesTypeKeyTermString: t.procedure
    .input(
      type({
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        termString: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
