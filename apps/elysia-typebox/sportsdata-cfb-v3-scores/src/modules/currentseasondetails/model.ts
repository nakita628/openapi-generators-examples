import { t, type UnwrapSchema } from 'elysia'

export const CurrentseasondetailsModel = {
  CurrentSeasonDetailsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
  }),
} as const

export type CurrentseasondetailsModel = {
  [k in keyof typeof CurrentseasondetailsModel]: UnwrapSchema<(typeof CurrentseasondetailsModel)[k]>
}
