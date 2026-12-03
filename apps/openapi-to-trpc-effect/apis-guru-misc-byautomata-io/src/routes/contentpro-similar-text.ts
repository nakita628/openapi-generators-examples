import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

const t = initTRPC.create()

export const contentproSimilarTextRouter = t.router({
  postContentproSimilarText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ text: Schema.String.annotate({ description: 'Any piece of text' }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calls_per_month: Schema.optionalKey(Schema.String),
          count_remaining: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                article: Schema.optionalKey(ArticleSchema),
                company: Schema.optionalKey(ContentProCompanySchema),
                snippets: Schema.optionalKey(ContentProSnippetsSchema),
              }),
            ),
          ),
          renewal_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
