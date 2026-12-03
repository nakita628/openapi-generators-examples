import { t, type UnwrapSchema } from 'elysia'

export const GetobjectsbyobjectidsModel = {
  Objects_GetObjectsByObjectIdsParams: t.Object({ tenantID: t.String() }),
  Objects_GetObjectsByObjectIdsQuery: t.Object({ 'api-version': t.String() }),
} as const

export type GetobjectsbyobjectidsModel = {
  [k in keyof typeof GetobjectsbyobjectidsModel]: UnwrapSchema<
    (typeof GetobjectsbyobjectidsModel)[k]
  >
}
