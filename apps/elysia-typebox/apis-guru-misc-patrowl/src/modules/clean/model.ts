import { t, type UnwrapSchema } from 'elysia'

export const CleanModel = {
  CleanScanPageParams: t.Object({ scanId: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type CleanModel = { [k in keyof typeof CleanModel]: UnwrapSchema<(typeof CleanModel)[k]> }
