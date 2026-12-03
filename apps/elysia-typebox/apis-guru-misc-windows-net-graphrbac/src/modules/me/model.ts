import { t, type UnwrapSchema } from 'elysia'

export const MeModel = {
  SignedInUser_GetParams: t.Object({ tenantID: t.String() }),
  SignedInUser_GetQuery: t.Object({ 'api-version': t.String() }),
  SignedInUser_ListOwnedObjectsParams: t.Object({ tenantID: t.String() }),
  SignedInUser_ListOwnedObjectsQuery: t.Object({ 'api-version': t.String() }),
} as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
