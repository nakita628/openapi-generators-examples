import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getV1ReportByIdParams: t.Object({ id: t.String() }),
  putV1ReportByIdParams: t.Object({ id: t.String() }),
  deleteV1ReportByIdParams: t.Object({ id: t.String() }),
  getV1SloByIdParams: t.Object({ id: t.String() }),
  putV1SloByIdParams: t.Object({ id: t.String() }),
  deleteV1SloByIdParams: t.Object({ id: t.String() }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
