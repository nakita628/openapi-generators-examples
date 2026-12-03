import { t, type UnwrapSchema } from 'elysia'

export const OpensearchModel = {
  openSearchQuery: t.Object({
    searchTerms: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 25 })),
    startIndex: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    spatial: t.Optional(t.String({ default: '-180.0,-90.0,180.0,90.0' })),
    sortKeys: t.Optional(
      t.UnionEnum(
        [
          'score,,desc',
          'spatial_area,,asc',
          'spatial_area,,desc',
          'temporal_duration,,asc',
          'temporal_duration,,desc',
          'updated,,desc',
        ],
        { default: 'score,,desc' },
      ),
    ),
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
    facetFilters: t.Optional(t.String()),
    source: t.Optional(t.UnionEnum(['NSIDC', 'ADE'], { default: 'NSIDC' })),
  }),
} as const

export type OpensearchModel = {
  [k in keyof typeof OpensearchModel]: UnwrapSchema<(typeof OpensearchModel)[k]>
}
