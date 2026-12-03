import { t, type UnwrapSchema } from 'elysia'

export const IsmemberofModel = {
  Groups_IsMemberOfParams: t.Object({ tenantID: t.String() }),
  Groups_IsMemberOfQuery: t.Object({ 'api-version': t.String() }),
} as const

export type IsmemberofModel = {
  [k in keyof typeof IsmemberofModel]: UnwrapSchema<(typeof IsmemberofModel)[k]>
}
