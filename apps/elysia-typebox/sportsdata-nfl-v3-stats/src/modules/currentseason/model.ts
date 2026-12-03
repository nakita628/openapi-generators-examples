import { t, type UnwrapSchema } from 'elysia'

export const CurrentseasonModel = {
  SeasonCurrentParams: t.Object({ format: t.String() }),
  SeasonCurrentResponse200: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
} as const

export type CurrentseasonModel = {
  [k in keyof typeof CurrentseasonModel]: UnwrapSchema<(typeof CurrentseasonModel)[k]>
}
