import { t, type UnwrapSchema } from 'elysia'

export const TitleModel = {
  getTitleQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getTitleSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postTitleSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postTitleSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Title name' })),
    militaryRank: t.Optional(
      t.BooleanString({ description: 'Whether it should be a military rank' }),
    ),
    fleetRank: t.Optional(t.BooleanString({ description: 'Whether it should be a fleet rank' })),
    religiousTitle: t.Optional(
      t.BooleanString({ description: 'Whether it should be a religious title' }),
    ),
    position: t.Optional(t.BooleanString({ description: 'Whether it should be a position' })),
    mirror: t.Optional(
      t.BooleanString({ description: 'Whether this title should be from mirror universe' }),
    ),
  }),
} as const

export type TitleModel = { [k in keyof typeof TitleModel]: UnwrapSchema<(typeof TitleModel)[k]> }
