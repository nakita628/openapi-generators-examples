import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SimilarSalePriceRespSchema } from '../components'

const t = initTRPC.create()

export const valuationRouter = t.router({
  getValuation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jwt: Schema.String,
          vin: Schema.String,
          dealerID: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          zipCode: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          latitude: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          longitude: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          radius: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          regionName: Schema.optionalKey(Schema.String),
          mileageLow: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          mileageHigh: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          daysBack: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(45)),
          ),
          newCars: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          extendedSearch: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sameYear: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SimilarSalePriceRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
