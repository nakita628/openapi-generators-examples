import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ArticleSchema, ContentProCompanySchema, ContentProSnippetsSchema } from '../components'

const t = initTRPC.create()

export const contentproSearchRouter = t.router({
  getContentproSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          terms: Schema.StructWithRest(
            Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(Schema.makeFilter((input) => ['terms'].every((key) => key in input))),
        }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
