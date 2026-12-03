import { t, type UnwrapSchema } from 'elysia'

export const TypesModel = {
  getTypesByIdParams: t.Object({ id: t.String() }),
  getTypesByIdQuery: t.Object({ key: t.String(), token: t.String() }),
} as const

export type TypesModel = { [k in keyof typeof TypesModel]: UnwrapSchema<(typeof TypesModel)[k]> }
