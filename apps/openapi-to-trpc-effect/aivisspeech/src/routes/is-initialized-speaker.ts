import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const isInitializedSpeakerRouter = t.router({
  getIsInitializedSpeaker: t.procedure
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
