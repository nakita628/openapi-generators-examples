import { t, type UnwrapSchema } from 'elysia'

export const SupportedDevicesModel = {
  supported_devicesQuery: t.Object({
    core_version: t.Optional(
      t.String({
        title: 'Core Version',
        description:
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      }),
    ),
  }),
} as const

export type SupportedDevicesModel = {
  [k in keyof typeof SupportedDevicesModel]: UnwrapSchema<(typeof SupportedDevicesModel)[k]>
}
