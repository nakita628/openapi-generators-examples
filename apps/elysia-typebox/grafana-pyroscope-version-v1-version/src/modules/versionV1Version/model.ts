import { t, type UnwrapSchema } from 'elysia'

export const VersionV1VersionModel = {
  versionV1VersionVersionHeaders: t.Object({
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

export type VersionV1VersionModel = {
  [k in keyof typeof VersionV1VersionModel]: UnwrapSchema<(typeof VersionV1VersionModel)[k]>
}
