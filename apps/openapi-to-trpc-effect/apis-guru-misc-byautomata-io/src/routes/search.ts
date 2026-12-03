import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SimilarCompanySearchSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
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
          page: Schema.StructWithRest(
            Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(Schema.makeFilter((input) => ['page'].every((key) => key in input)))
            .pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calls_per_month: Schema.optionalKey(Schema.String),
          companies: Schema.optionalKey(Schema.Array(SimilarCompanySearchSchema)),
          count_remaining: Schema.optionalKey(Schema.String),
          renewal_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
