import { t, type UnwrapSchema } from 'elysia'

export const FacilitiesModel = {
  findFacilitiesQuery: t.Object({
    include: t.Optional(t.Array(t.UnionEnum(['address', 'labels'], { default: undefined }))),
    exclude: t.Optional(
      t.Array(t.UnionEnum(['address', 'labels'], { default: undefined }), { default: ['address'] }),
    ),
  }),
} as const

export type FacilitiesModel = {
  [k in keyof typeof FacilitiesModel]: UnwrapSchema<(typeof FacilitiesModel)[k]>
}
