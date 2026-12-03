import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HistoricalListingSchema } from '../components'

const t = initTRPC.create()

export const historyRouter = t.router({
  getHistoryCarUkVrm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          vrm: Schema.String,
          page: Schema.optionalKey(Schema.Number),
          include_duplicates: Schema.optionalKey(Schema.Boolean),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HistoricalListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHistoryCarVin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          vin: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 10, {
              expected: 'a string of at least 10 characters',
            }),
          ),
          fields: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number),
          include_duplicates: Schema.optionalKey(Schema.Boolean),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HistoricalListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
