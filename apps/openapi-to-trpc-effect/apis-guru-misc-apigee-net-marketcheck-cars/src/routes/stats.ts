import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DailyStatsSchema } from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsCar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['us', 'ca']).pipe(
            Schema.withDecodingDefault(Effect.succeed('us')),
          ),
          car_type: Schema.Literals(['new', 'used']).pipe(
            Schema.withDecodingDefault(Effect.succeed('used')),
          ),
          ymm: Schema.optionalKey(Schema.String),
          ymmt: Schema.optionalKey(Schema.String),
          taxonomy_vin: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city_state: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DailyStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
