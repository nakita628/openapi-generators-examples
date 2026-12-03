import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SupportedDevicesInfoSchema } from '../components'

const t = initTRPC.create()

export const supportedDevicesRouter = t.router({
  getSupportedDevices: t.procedure
    .input(
      type({
        'core_version?': type('string').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
      }),
    )
    .output(SupportedDevicesInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
