import { t, type UnwrapSchema } from 'elysia'

export const OccupationModel = {
  getOccupationQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getOccupationSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postOccupationSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postOccupationSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Occupation name' })),
    legalOccupation: t.Optional(
      t.BooleanString({ description: 'Whether it should be a legal occupation' }),
    ),
    medicalOccupation: t.Optional(
      t.BooleanString({ description: 'Whether it should be a medical occupation' }),
    ),
    scientificOccupation: t.Optional(
      t.BooleanString({ description: 'Whether it should be a scientific occupation' }),
    ),
  }),
} as const

export type OccupationModel = {
  [k in keyof typeof OccupationModel]: UnwrapSchema<(typeof OccupationModel)[k]>
}
