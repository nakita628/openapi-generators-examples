import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmLimits202609AssociationsLabelsQuery: t.Object({
    fromObjectTypeId: t.Optional(t.String({ example: null })),
    toObjectTypeId: t.Optional(t.String({ example: null })),
  }),
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdToParams: t.Object({
    fromObjectTypeId: t.String({ example: null }),
  }),
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdParams: t.Object({
    fromObjectTypeId: t.String({ example: null }),
    toObjectTypeId: t.String({ example: null }),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
