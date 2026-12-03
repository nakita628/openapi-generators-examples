import { t, type UnwrapSchema } from 'elysia'

export const LastcompletedseasonModel = {
  SeasonLastCompletedParams: t.Object({ format: t.String() }),
  SeasonLastCompletedResponse200: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
} as const

export type LastcompletedseasonModel = {
  [k in keyof typeof LastcompletedseasonModel]: UnwrapSchema<(typeof LastcompletedseasonModel)[k]>
}
