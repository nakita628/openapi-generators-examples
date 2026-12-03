import { t, type UnwrapSchema } from 'elysia'

export const LiteratureModel = {
  getLiteratureQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getLiteratureSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postLiteratureSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postLiteratureSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Literature title' })),
    earthlyOrigin: t.Optional(
      t.BooleanString({ description: 'Whether it should be of earthly origin' }),
    ),
    shakespeareanWork: t.Optional(
      t.BooleanString({ description: 'Whether it should be a Shakespearean work' }),
    ),
    report: t.Optional(t.BooleanString({ description: 'Whether it should be a report' })),
    scientificLiterature: t.Optional(
      t.BooleanString({ description: 'Whether it should be a scientific literature' }),
    ),
    technicalManual: t.Optional(
      t.BooleanString({ description: 'Whether it should be a technical manual' }),
    ),
    religiousLiterature: t.Optional(
      t.BooleanString({ description: 'Whether it should be a religious literature' }),
    ),
  }),
} as const

export type LiteratureModel = {
  [k in keyof typeof LiteratureModel]: UnwrapSchema<(typeof LiteratureModel)[k]>
}
