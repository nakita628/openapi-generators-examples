import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PackageSearchResultSchema } from '../components'

const t = initTRPC.create()

export const searchperpackageRouter = t.router({
  getSearchperpackage: t.procedure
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
    .output(Schema.toStandardSchemaV1(Schema.Array(PackageSearchResultSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
