import { t, type UnwrapSchema } from 'elysia'

export const SpacecraftModel = {
  getSpacecraftQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getSpacecraftSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postSpacecraftSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postSpacecraftSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Spacecraft name' })),
  }),
} as const

export type SpacecraftModel = {
  [k in keyof typeof SpacecraftModel]: UnwrapSchema<(typeof SpacecraftModel)[k]>
}
