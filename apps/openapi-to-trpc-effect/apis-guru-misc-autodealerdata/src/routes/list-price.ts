import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BasicModelStatsRespSchema } from '../components'

const t = initTRPC.create()

export const listPriceRouter = t.router({
  getListPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jwt: Schema.String,
          brandName: Schema.String,
          regionName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('REGION_STATE_CA')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BasicModelStatsRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
