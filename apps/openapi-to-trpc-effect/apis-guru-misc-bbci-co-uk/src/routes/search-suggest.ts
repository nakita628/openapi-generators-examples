import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const searchSuggestRouter = t.router({
  getSearchSuggest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefault(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefault(Effect.succeed('available')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
