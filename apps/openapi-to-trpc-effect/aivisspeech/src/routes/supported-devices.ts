import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SupportedDevicesInfoSchema } from '../components'

const t = initTRPC.create()

export const supportedDevicesRouter = t.router({
  getSupportedDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          core_version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SupportedDevicesInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
