import { t, type UnwrapSchema } from 'elysia'

export const CurrentseasontypeModel = {
  CurrentSeasontypeParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  CurrentSeasontypeResponse200: t.Union([t.String(), t.Null()]),
} as const

export type CurrentseasontypeModel = {
  [k in keyof typeof CurrentseasontypeModel]: UnwrapSchema<(typeof CurrentseasontypeModel)[k]>
}
