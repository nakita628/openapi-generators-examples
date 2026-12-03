import { t, type UnwrapSchema } from 'elysia'

export const ConflictModel = {
  getConflictQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getConflictSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postConflictSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postConflictSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Conflict name' })),
    yearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year of the conflict',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year of the conflict',
      }),
    ),
    earthConflict: t.Optional(
      t.BooleanString({ description: 'Whether it should be an Earth conflict' }),
    ),
    federationWar: t.Optional(
      t.BooleanString({
        description: 'Whether this conflict should be a part of war involving Federation',
      }),
    ),
    klingonWar: t.Optional(
      t.BooleanString({
        description: 'Whether this conflict should be a part of war involving the Klingons',
      }),
    ),
    dominionWarBattle: t.Optional(
      t.BooleanString({ description: 'Whether this conflict should be a Dominion war battle' }),
    ),
    alternateReality: t.Optional(
      t.BooleanString({ description: 'Whether this conflict should be from alternate reality' }),
    ),
  }),
} as const

export type ConflictModel = {
  [k in keyof typeof ConflictModel]: UnwrapSchema<(typeof ConflictModel)[k]>
}
