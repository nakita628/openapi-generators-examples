import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listingsByZipCodeRouter = t.router({
  getListingsByZipCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jwt: Schema.String,
          zipCode: Schema.Number.check(Schema.isInt()),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          newCars: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          modelName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
