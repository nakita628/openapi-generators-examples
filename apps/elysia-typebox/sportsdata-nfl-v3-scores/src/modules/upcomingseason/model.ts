import { t, type UnwrapSchema } from 'elysia'

export const UpcomingseasonModel = {
  SeasonUpcomingParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  SeasonUpcomingResponse200: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
} as const

export type UpcomingseasonModel = {
  [k in keyof typeof UpcomingseasonModel]: UnwrapSchema<(typeof UpcomingseasonModel)[k]>
}
