import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const contentBlocksRouter = t.router({
  getContentBlocksInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content_block_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{content_block_id}}'] }),
          ),
          include_inclusion_data: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['No'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentBlocksList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modified_after: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01T01:01:01.000000'] }),
          ),
          modified_before: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-02-01T01:01:01.000000'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
