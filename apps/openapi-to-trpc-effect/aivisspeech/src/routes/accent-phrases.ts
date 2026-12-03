import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AccentPhraseSchema } from '../components'

const t = initTRPC.create()

export const accentPhrasesRouter = t.router({
  postAccentPhrases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String,
          speaker: Schema.Number.check(Schema.isInt()),
          is_kana: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          enable_katakana_english: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          }),
          core_version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccentPhraseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
