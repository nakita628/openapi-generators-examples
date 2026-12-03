import { t, type UnwrapSchema } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'

export const TypesModel = {
  getTypesResponse200: t.Array(t.String()),
  getTypesByTypeParams: t.Object({ type: t.String() }),
  getTypesByTypeResponse200: t.Array(CardResumeSchema),
} as const

export type TypesModel = { [k in keyof typeof TypesModel]: UnwrapSchema<(typeof TypesModel)[k]> }
