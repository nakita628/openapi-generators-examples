import { t, type UnwrapSchema } from 'elysia'

export const CurrentseasonModel = {
  CurrentSeasonParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
} as const

export type CurrentseasonModel = {
  [k in keyof typeof CurrentseasonModel]: UnwrapSchema<(typeof CurrentseasonModel)[k]>
}
