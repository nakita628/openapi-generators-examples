import { t, type UnwrapSchema } from 'elysia'
import { SpellSchema } from '../../components/schemas'

export const SpellsModel = {
  SpellsParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  SpellsResponse200: t.Array(SpellSchema),
} as const

export type SpellsModel = { [k in keyof typeof SpellsModel]: UnwrapSchema<(typeof SpellsModel)[k]> }
