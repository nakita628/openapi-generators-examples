import { t, type UnwrapSchema } from 'elysia'

export const CapabilitiesV1FeatureflagsserviceModel = {
  capabilitiesV1FeatureFlagsServiceGetFeatureFlagsHeaders: t.Object({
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

export type CapabilitiesV1FeatureflagsserviceModel = {
  [k in keyof typeof CapabilitiesV1FeatureflagsserviceModel]: UnwrapSchema<
    (typeof CapabilitiesV1FeatureflagsserviceModel)[k]
  >
}
