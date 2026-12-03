import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const homeRouter = t.router({
  getHomeHighlights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefault(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefault(Effect.succeed('available')),
          ),
          mixin: Schema.optionalKey(
            Schema.Union([Schema.Literal('live'), Schema.Literal('promotions')]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
