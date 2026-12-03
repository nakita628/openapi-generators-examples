import { t, type UnwrapSchema } from 'elysia'

export const RegionsModel = {
  Get_Regions_Query: t.Object({
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
  }),
} as const

export type RegionsModel = {
  [k in keyof typeof RegionsModel]: UnwrapSchema<(typeof RegionsModel)[k]>
}
