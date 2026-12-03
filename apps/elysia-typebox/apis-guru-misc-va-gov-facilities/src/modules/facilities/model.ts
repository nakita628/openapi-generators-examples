import { t, type UnwrapSchema } from 'elysia'

export const FacilitiesModel = {
  getFacilitiesByLocationQuery: t.Object({
    ids: t.Optional(t.Array(t.String())),
    zip: t.Optional(t.String()),
    state: t.Optional(t.String()),
    lat: t.Optional(t.Number({ format: 'float' })),
    long: t.Optional(t.Number({ format: 'float' })),
    'bbox[]': t.Optional(t.Array(t.Number({ format: 'float' }), { minItems: 4, maxItems: 4 })),
    visn: t.Optional(t.Number()),
    type: t.Optional(
      t.UnionEnum(['health', 'cemetery', 'benefits', 'vet_center'], { default: undefined }),
    ),
    'services[]': t.Optional(t.Array(t.String())),
    mobile: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
  }),
  getAllFacilitiesHeaders: t.Object({
    accept: t.UnionEnum(['application/geo+json', 'application/vnd.geo+json', 'text/csv'], {
      default: undefined,
    }),
  }),
  getFacilityByIdParams: t.Object({ id: t.String() }),
} as const

export type FacilitiesModel = {
  [k in keyof typeof FacilitiesModel]: UnwrapSchema<(typeof FacilitiesModel)[k]>
}
