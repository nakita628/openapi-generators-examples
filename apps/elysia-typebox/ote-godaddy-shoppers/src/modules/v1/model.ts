import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getParams: t.Object({ shopperId: t.String() }),
  getQuery: t.Object({ includes: t.Optional(t.Array(t.Literal('customerId'))) }),
  updateParams: t.Object({ shopperId: t.String() }),
  deleteModuleParams: t.Object({ shopperId: t.String({ maxLength: 10 }) }),
  deleteModuleQuery: t.Object({ auditClientIp: t.String() }),
  changePasswordParams: t.Object({ shopperId: t.String() }),
  getStatusParams: t.Object({ shopperId: t.String({ maxLength: 10 }) }),
  getStatusQuery: t.Object({ auditClientIp: t.String() }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
