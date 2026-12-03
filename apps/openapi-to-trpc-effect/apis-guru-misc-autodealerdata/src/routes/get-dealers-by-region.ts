import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DealershipDataPaginatedRespSchema } from '../components'

const t = initTRPC.create()

export const getDealersByRegionRouter = t.router({
  getGetDealersByRegion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jwt: Schema.String,
          regionName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('REGION_STATE_CA')),
          ),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DealershipDataPaginatedRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
