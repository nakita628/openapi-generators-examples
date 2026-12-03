import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BucketRespSchema } from '../components'

const t = initTRPC.create()

export const salePriceHistogramRouter = t.router({
  getSalePriceHistogram: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jwt: Schema.String,
          modelName: Schema.String,
          brandName: Schema.String,
          regionName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('REGION_STATE_CA')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
