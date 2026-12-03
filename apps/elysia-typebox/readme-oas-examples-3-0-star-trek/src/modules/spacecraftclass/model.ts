import { t, type UnwrapSchema } from 'elysia'

export const SpacecraftclassModel = {
  getSpacecraftClassQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getSpacecraftClassSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postSpacecraftClassSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postSpacecraftClassSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Spacecraft class name' })),
    warpCapableSpecies: t.Optional(
      t.BooleanString({ description: 'Whether it should be a warp-capable spacecraft class' }),
    ),
    alternateReality: t.Optional(
      t.BooleanString({
        description: 'Whether this spacecraft class should be from alternate reality',
      }),
    ),
  }),
} as const

export type SpacecraftclassModel = {
  [k in keyof typeof SpacecraftclassModel]: UnwrapSchema<(typeof SpacecraftclassModel)[k]>
}
