import { t, type UnwrapSchema } from 'elysia'

export const StatusModel = {
  StatusScanPageParams: t.Object({ scanId: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type StatusModel = { [k in keyof typeof StatusModel]: UnwrapSchema<(typeof StatusModel)[k]> }
