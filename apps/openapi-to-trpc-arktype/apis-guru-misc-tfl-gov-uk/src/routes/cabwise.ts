import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SystemObjectSchema } from '../components'

const t = initTRPC.create()

export const CabwiseRouter = t.router({
  getCabwiseSearch: t.procedure
    .input(
      type({
        lat: 'number',
        lon: 'number',
        'optype?': 'string',
        'wc?': 'string',
        'radius?': 'number',
        'name?': 'string',
        'maxResults?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'legacyFormat?': 'boolean',
        'forceXml?': 'boolean',
        'twentyFourSevenOnly?': 'boolean',
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
