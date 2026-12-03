import { t, type UnwrapSchema } from 'elysia'

export const LastcompletedweekModel = {
  WeekLastCompletedParams: t.Object({ format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }) }),
  WeekLastCompletedResponse200: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
} as const

export type LastcompletedweekModel = {
  [k in keyof typeof LastcompletedweekModel]: UnwrapSchema<(typeof LastcompletedweekModel)[k]>
}
