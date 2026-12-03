import { t, type UnwrapSchema } from 'elysia'

export const ConstantsModel = {
  get_constants_by_resourceParams: t.Object({ resource: t.String() }),
} as const

export type ConstantsModel = {
  [k in keyof typeof ConstantsModel]: UnwrapSchema<(typeof ConstantsModel)[k]>
}
