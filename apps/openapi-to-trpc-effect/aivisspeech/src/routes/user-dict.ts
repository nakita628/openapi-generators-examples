import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { UserDictWordForCompatSchema, UserDictWordSchema } from '../components'

const t = initTRPC.create()

export const userDictRouter = t.router({
  getUserDict: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enable_compound_accent: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              '複数のアクセント句を持つ単語の扱いを指定する<br>false の場合は API 互換性のため、最初のアクセント句の情報のみを返します。<br>未指定時は `false` が設定されます。',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([UserDictWordSchema, UserDictWordForCompatSchema]),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
