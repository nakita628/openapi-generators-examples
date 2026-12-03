import { t, type UnwrapSchema } from 'elysia'

export const StatusModel = {
  getStatusResponse200: t.Object({
    version: t.Optional(t.String({ example: '1.0.0' })),
    commitTag: t.Optional(t.String()),
    updateAvailable: t.Optional(t.Boolean()),
    commitsBehind: t.Optional(t.Number()),
    restartRequired: t.Optional(t.Boolean()),
  }),
  getStatusAppdataResponse200: t.Object({
    appData: t.Optional(t.Boolean({ example: true })),
    appDataPath: t.Optional(t.String({ example: '/app/config' })),
  }),
} as const

export type StatusModel = { [k in keyof typeof StatusModel]: UnwrapSchema<(typeof StatusModel)[k]> }
