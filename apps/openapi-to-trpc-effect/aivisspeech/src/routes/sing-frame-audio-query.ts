import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FrameAudioQuerySchema, NoteSchema } from '../components'

const t = initTRPC.create()

export const singFrameAudioQueryRouter = t.router({
  postSingFrameAudioQuery: t.procedure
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
          notes: Schema.Array(NoteSchema).annotate({ description: '音符のリスト' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FrameAudioQuerySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
