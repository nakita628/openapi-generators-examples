import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { APIResponseSimilaritySchema } from '../components'

const t = initTRPC.create()

export const similarityRouter = t.router({
  postSimilarityByContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content for searching similarity.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIResponseSimilaritySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimilarityBySong: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ song_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(APIResponseSimilaritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
