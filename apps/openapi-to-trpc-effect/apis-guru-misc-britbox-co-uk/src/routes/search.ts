import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SearchResultsSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          term: Schema.String,
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['tv', 'movies', 'people', 'other'])),
          ),
          group: Schema.optionalKey(Schema.Boolean),
          max_results: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          max_rating: Schema.optionalKey(Schema.String),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
