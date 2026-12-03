import { t, type UnwrapSchema } from 'elysia'
import { ByeSchema } from '../../components/schemas'

export const ByesModel = {
  ByeWeeksParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  ByeWeeksResponse200: t.Array(ByeSchema),
} as const

export type ByesModel = { [k in keyof typeof ByesModel]: UnwrapSchema<(typeof ByesModel)[k]> }
