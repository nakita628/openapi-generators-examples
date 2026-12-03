import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PopularCarsSchema } from '../components'

const t = initTRPC.create()

export const popularRouter = t.router({
  getPopularCars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city_state: Schema.optionalKey(Schema.String),
          car_type: Schema.Literals(['new', 'used']),
          country: Schema.Literals(['us', 'ca', 'US', 'CA']).pipe(
            Schema.withDecodingDefault(Effect.succeed('us')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PopularCarsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
