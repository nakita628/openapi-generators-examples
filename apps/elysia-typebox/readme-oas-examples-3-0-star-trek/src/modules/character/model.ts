import { t, type UnwrapSchema } from 'elysia'

export const CharacterModel = {
  getCharacterQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getCharacterSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postCharacterSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postCharacterSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Character name' })),
    gender: t.Optional(t.String({ description: 'Character gender' })),
    deceased: t.Optional(
      t.BooleanString({ description: 'Whether it should be a deceased character' }),
    ),
    hologram: t.Optional(t.BooleanString({ description: 'Whether it should be a hologram' })),
    fictionalCharacter: t.Optional(
      t.BooleanString({
        description: 'Whether it should be a fictional character (from universe point of view)',
      }),
    ),
    mirror: t.Optional(
      t.BooleanString({ description: 'Whether it should be a mirror universe character' }),
    ),
    alternateReality: t.Optional(
      t.BooleanString({ description: 'Whether it should be a alternate reality character' }),
    ),
  }),
} as const

export type CharacterModel = {
  [k in keyof typeof CharacterModel]: UnwrapSchema<(typeof CharacterModel)[k]>
}
