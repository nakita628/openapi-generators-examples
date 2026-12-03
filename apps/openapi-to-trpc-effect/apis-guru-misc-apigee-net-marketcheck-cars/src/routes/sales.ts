import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SalesSchema } from '../components'

const t = initTRPC.create()

export const salesRouter = t.router({
  getSalesCar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          car_type: Schema.Literals(['new', 'used']).pipe(
            Schema.withDecodingDefault(Effect.succeed('used')),
          ),
          make: Schema.optionalKey(Schema.String),
          mm: Schema.optionalKey(Schema.String),
          ymm: Schema.optionalKey(Schema.String),
          ymmt: Schema.optionalKey(Schema.String),
          taxonomy_vin: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city_state: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['us', 'ca', 'US', 'CA']).pipe(
            Schema.withDecodingDefault(Effect.succeed('us')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
