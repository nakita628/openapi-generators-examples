import { t, type UnwrapSchema } from 'elysia'

export const UpcomingweekModel = {
  WeekUpcomingParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  WeekUpcomingResponse200: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
} as const

export type UpcomingweekModel = {
  [k in keyof typeof UpcomingweekModel]: UnwrapSchema<(typeof UpcomingweekModel)[k]>
}
