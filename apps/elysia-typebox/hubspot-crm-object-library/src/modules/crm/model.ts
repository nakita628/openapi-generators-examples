import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmObjectLibrary202609EnablementObjectTypeIdCrmObjectLibrary202603EnablementObjectTypeIdParams:
    t.Object({ objectTypeId: t.String({ example: null }) }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
