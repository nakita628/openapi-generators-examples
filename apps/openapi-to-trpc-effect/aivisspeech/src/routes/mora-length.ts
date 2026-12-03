import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccentPhraseSchema } from '../components'

const t = initTRPC.create()

export const moraLengthRouter = t.router({
  postMoraLength: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speaker: Schema.Number.check(Schema.isInt()),
          core_version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            }),
          ),
          body: Schema.Array(AccentPhraseSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccentPhraseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
