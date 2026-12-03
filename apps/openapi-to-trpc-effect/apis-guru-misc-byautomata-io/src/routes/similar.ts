import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { InputCompanySchema, SimilarCompanySchema } from '../components'

const t = initTRPC.create()

export const similarRouter = t.router({
  getSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          link: Schema.Struct({
            link: Schema.String.annotate({ description: 'Any company website. Ex. apple.com' }),
          }),
          page: Schema.StructWithRest(
            Schema.Struct({
              link: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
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
          companies: Schema.optionalKey(Schema.Array(SimilarCompanySchema)),
          count_remaining: Schema.optionalKey(Schema.String),
          input_company: Schema.optionalKey(InputCompanySchema),
          renewal_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
