import { t, type UnwrapSchema } from 'elysia'

export const DevicesModel = {
  GetDevicesQuery: t.Object({
    supportsSync: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Gets or sets a value indicating whether [supports synchronize].',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    userId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Gets or sets the user identifier.' }),
        t.Null(),
      ]),
    ),
  }),
  DeleteDeviceQuery: t.Object({ id: t.String({ description: 'Device Id.' }) }),
  GetDeviceInfoQuery: t.Object({ id: t.String({ description: 'Device Id.' }) }),
  GetDeviceOptionsQuery: t.Object({ id: t.String({ description: 'Device Id.' }) }),
  UpdateDeviceOptionsQuery: t.Object({ id: t.String({ description: 'Device Id.' }) }),
} as const

export type DevicesModel = {
  [k in keyof typeof DevicesModel]: UnwrapSchema<(typeof DevicesModel)[k]>
}
