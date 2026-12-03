import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
          start: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          end: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('now'))),
          direction: Schema.Literals(['forwards', 'backwards']).pipe(
            Schema.withDecodingDefault(Effect.succeed('backwards')),
          ),
          unit: Schema.Literals(['minute', 'hour', 'day', 'month']).pipe(
            Schema.withDecodingDefault(Effect.succeed('minute')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
