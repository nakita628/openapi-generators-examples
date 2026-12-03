import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchAspectIdFullsearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aspectId: Schema.Literals([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('complete'))),
          q: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('water'))),
          s: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          e: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          nFrag: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          lFrag: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
