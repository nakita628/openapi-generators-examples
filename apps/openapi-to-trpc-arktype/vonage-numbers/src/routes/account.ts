import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CountrySchema, InboundNumbersSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccountNumbers: t.procedure
    .input(
      type({
        'application_id?': 'string',
        'has_application?': 'boolean',
        'country?': CountrySchema,
        'pattern?': 'string',
        'search_pattern?': '0 | 1 | 2',
        'size?': 'number.integer <= 100',
        'index?': 'number.integer',
      }),
    )
    .output(InboundNumbersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
