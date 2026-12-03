import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SpeakerInfoSchema } from '../components'

const t = initTRPC.create()

export const speakerInfoRouter = t.router({
  getSpeakerInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speaker_uuid: Schema.String,
          resource_format: Schema.Literals(['base64', 'url']).pipe(
            Schema.withDecodingDefault(Effect.succeed('base64')),
          ),
          core_version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpeakerInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
