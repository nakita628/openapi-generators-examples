import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AnchoreImageTagSummaryListSchema } from '../components'

const t = initTRPC.create()

export const summariesRouter = t.router({
  getSummariesImagetags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image_status: Schema.Array(Schema.Literals(['all', 'active', 'deleting'])).pipe(
            Schema.withDecodingDefault(Effect.succeed(['active'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnchoreImageTagSummaryListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
