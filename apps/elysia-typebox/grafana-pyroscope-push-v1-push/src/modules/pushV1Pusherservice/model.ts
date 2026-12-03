import { t, type UnwrapSchema } from 'elysia'

export const PushV1PusherserviceModel = {
  pushV1PusherServicePushHeaders: t.Object({
    'connect-protocol-version': t
      .Transform(
        t.Union([
          t.Literal('1'),
          t.Literal(1, {
            title: 'Connect-Protocol-Version',
            description: 'Define the version of the Connect protocol',
          }),
        ]),
      )
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    'connect-timeout-ms': t.Optional(
      t.Number({ title: 'Connect-Timeout-Ms', description: 'Define the timeout, in ms' }),
    ),
  }),
} as const

export type PushV1PusherserviceModel = {
  [k in keyof typeof PushV1PusherserviceModel]: UnwrapSchema<(typeof PushV1PusherserviceModel)[k]>
}
