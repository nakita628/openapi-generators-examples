import { t, type UnwrapSchema } from 'elysia'

export const CurrentseasonModel = {
  SeasonCurrentParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  SeasonCurrentResponse200: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
} as const

export type CurrentseasonModel = {
  [k in keyof typeof CurrentseasonModel]: UnwrapSchema<(typeof CurrentseasonModel)[k]>
}
