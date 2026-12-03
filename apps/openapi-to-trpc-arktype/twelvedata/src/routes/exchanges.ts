import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetExchanges200ResponseSchema, TypeEnumSchema } from '../components'

const t = initTRPC.create()

export const exchangesRouter = t.router({
  getExchanges: t.procedure
    .input(
      type({
        'type?': TypeEnumSchema,
        'name?': 'string',
        'code?': 'string',
        'country?': 'string',
        'format?': FormatEnumSchema,
        'delimiter?': 'string',
        'show_plan?': 'boolean',
      }),
    )
    .output(GetExchanges200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
