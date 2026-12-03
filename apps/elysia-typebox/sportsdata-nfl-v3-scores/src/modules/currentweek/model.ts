import { t, type UnwrapSchema } from 'elysia'

export const CurrentweekModel = {
  WeekCurrentParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  WeekCurrentResponse200: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
} as const

export type CurrentweekModel = {
  [k in keyof typeof CurrentweekModel]: UnwrapSchema<(typeof CurrentweekModel)[k]>
}
