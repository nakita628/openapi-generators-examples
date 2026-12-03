import { t, type UnwrapSchema } from 'elysia'
import { RefereeSchema } from '../../components/schemas'

export const RefereesModel = {
  RefereesParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  RefereesResponse200: t.Array(RefereeSchema),
} as const

export type RefereesModel = {
  [k in keyof typeof RefereesModel]: UnwrapSchema<(typeof RefereesModel)[k]>
}
