import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const numbersRouter = t.router({
  getNumbers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNumbersBuyDedicatedNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dedicated_number: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersSearchCountrySearch1SearchType2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          search: Schema.String,
          search_type: Schema.Number,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
