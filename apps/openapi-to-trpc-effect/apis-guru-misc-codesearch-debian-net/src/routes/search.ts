import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SearchResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          match_mode: Schema.Literals(['literal', 'regexp']).pipe(
            Schema.withDecodingDefault(Effect.succeed('regexp')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SearchResultSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
