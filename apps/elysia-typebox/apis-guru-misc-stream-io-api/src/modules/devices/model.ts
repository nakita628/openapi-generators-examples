import { t, type UnwrapSchema } from 'elysia'

export const DevicesModel = {
  ListDevicesQuery: t.Object({
    user_id: t.Optional(
      t.String({
        title: 'User ID',
        description: '**Server-side only**. User ID which server acts upon',
        writeOnly: true,
      }),
    ),
  }),
  DeleteDeviceQuery: t.Object({
    id: t.Optional(t.String({ title: 'ID', description: 'Device ID to delete', writeOnly: true })),
    user_id: t.Optional(
      t.String({
        title: 'User ID',
        description: '**Server-side only**. User ID which server acts upon',
        writeOnly: true,
      }),
    ),
  }),
} as const

export type DevicesModel = {
  [k in keyof typeof DevicesModel]: UnwrapSchema<(typeof DevicesModel)[k]>
}
