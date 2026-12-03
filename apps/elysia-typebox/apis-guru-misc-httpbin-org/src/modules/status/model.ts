import { t, type UnwrapSchema } from 'elysia'

export const StatusModel = {
  getStatusByCodesParams: t.Object({ codes: t.String() }),
  putStatusByCodesParams: t.Object({ codes: t.String() }),
  postStatusByCodesParams: t.Object({ codes: t.String() }),
  deleteStatusByCodesParams: t.Object({ codes: t.String() }),
  patchStatusByCodesParams: t.Object({ codes: t.String() }),
} as const

export type StatusModel = { [k in keyof typeof StatusModel]: UnwrapSchema<(typeof StatusModel)[k]> }
