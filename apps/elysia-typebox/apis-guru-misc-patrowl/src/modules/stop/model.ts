import { t, type UnwrapSchema } from 'elysia'

export const StopModel = {
  StopScanPageParams: t.Object({ scanId: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type StopModel = { [k in keyof typeof StopModel]: UnwrapSchema<(typeof StopModel)[k]> }
