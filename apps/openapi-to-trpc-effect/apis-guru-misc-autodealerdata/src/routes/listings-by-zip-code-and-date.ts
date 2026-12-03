import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listingsByZipCodeAndDateRouter = t.router({
  getListingsByZipCodeAndDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jwt: Schema.String,
          zipCode: Schema.Number.check(Schema.isInt()),
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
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
