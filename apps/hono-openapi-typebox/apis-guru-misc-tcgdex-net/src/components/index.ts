import { Type, type Static } from 'typebox'

export const WeakResSchema = Type.Array(
  Type.Object({
    type: Type.String({ examples: ['Psychic'] }),
    value: Type.Optional(Type.String({ examples: ['x2'] })),
  }),
  { ref: 'WeakRes' },
)

export type WeakRes = Static<typeof WeakResSchema>

export const SetResumeSchema = Type.Object(
  {
    cardCount: Type.Object({
      official: Type.Number({ examples: [100] }),
      total: Type.Number({ examples: [101] }),
    }),
    id: Type.String({ examples: ['base1'] }),
    logo: Type.Optional(
      Type.String({ examples: ['https://assets.tcgdex.net/en/base/base1/logo'] }),
    ),
    name: Type.String({ examples: ['Base Set'] }),
    symbol: Type.Optional(
      Type.String({ examples: ['https://assets.tcgdex.net/univ/base/base1/symbol'] }),
    ),
  },
  { ref: 'SetResume' },
)

export type SetResume = Static<typeof SetResumeSchema>

export const CardSchema = Type.Object(
  {
    abilities: Type.Optional(
      Type.Array(
        Type.Object({
          effect: Type.Optional(Type.String({ examples: ['As often as you like...'] })),
          name: Type.Optional(Type.String({ examples: ['Damage Swap'] })),
          type: Type.Optional(Type.String({ examples: ['Poke-POWER'] })),
        }),
      ),
    ),
    attacks: Type.Optional(
      Type.Array(
        Type.Object({
          cost: Type.Optional(Type.Array(Type.String({ examples: [''] }))),
          damage: Type.Optional(Type.Number({ examples: [30] })),
          effect: Type.Optional(Type.String({ examples: ['Flip a coin. If heads, ...'] })),
          name: Type.String({ examples: ['Confuse Ray'] }),
        }),
      ),
    ),
    category: Type.String({ examples: ['Pokemon'] }),
    description: Type.Optional(Type.String()),
    dexId: Type.Optional(Type.Array(Type.Number())),
    energyType: Type.Optional(Type.String()),
    evolveFrom: Type.Optional(Type.String({ examples: ['Kadabra'] })),
    hp: Type.Optional(Type.Number({ examples: [80] })),
    id: Type.String({ examples: ['base1-1'] }),
    illustrator: Type.Optional(Type.String({ examples: ['Ken Sugimori'] })),
    image: Type.Optional(Type.String({ examples: ['https://assets.tcgdex.net/en/base/base1/1'] })),
    item: Type.Optional(Type.Object({ effect: Type.String(), name: Type.String() })),
    legal: Type.Object({
      expanded: Type.Optional(Type.Boolean({ examples: [false] })),
      standard: Type.Optional(Type.Boolean({ examples: [false] })),
    }),
    level: Type.Optional(Type.Number({ examples: [30] })),
    localId: Type.String({ examples: ['1'] }),
    name: Type.String({ examples: ['Alakazam'] }),
    rarity: Type.String({ examples: ['Rare'] }),
    regulationMark: Type.Optional(Type.String({ examples: ['D'] })),
    resistances: Type.Optional(Type.Array(WeakResSchema)),
    retreat: Type.Optional(Type.Number({ examples: [3] })),
    set: SetResumeSchema,
    stage: Type.Optional(Type.String({ examples: ['Stage2'] })),
    suffix: Type.Optional(Type.String()),
    trainerType: Type.Optional(Type.String()),
    types: Type.Optional(Type.Array(Type.String({ examples: ['Psychic'] }))),
    variants: Type.Optional(
      Type.Object({
        firstEdition: Type.Boolean(),
        holo: Type.Boolean(),
        normal: Type.Boolean(),
        reverse: Type.Boolean(),
        wPromo: Type.Boolean(),
      }),
    ),
    weaknesses: Type.Optional(Type.Array(WeakResSchema)),
  },
  { ref: 'Card' },
)

export type Card = Static<typeof CardSchema>

export const CardResumeSchema = Type.Object(
  {
    id: Type.String({ examples: ['base1-1'] }),
    image: Type.Optional(Type.String({ examples: ['https://assets.tcgdex.net/en/base/base1/1'] })),
    localId: Type.String({ examples: ['1'] }),
    name: Type.String({ examples: ['Alakazam'] }),
  },
  { ref: 'CardResume' },
)

export type CardResume = Static<typeof CardResumeSchema>

export const SerieSchema = Type.Object(
  {
    id: Type.String(),
    logo: Type.Optional(Type.String()),
    name: Type.String(),
    sets: Type.Array(SetResumeSchema),
  },
  { ref: 'Serie' },
)

export type Serie = Static<typeof SerieSchema>

export const SerieResumeSchema = Type.Object(
  { id: Type.String(), logo: Type.Optional(Type.String()), name: Type.String() },
  { ref: 'SerieResume' },
)

export type SerieResume = Static<typeof SerieResumeSchema>

export const SetSchema = Type.Object(
  {
    cardCount: Type.Object({
      firstEd: Type.Optional(Type.Number()),
      holo: Type.Optional(Type.Number()),
      normal: Type.Optional(Type.Number()),
      official: Type.Number({ examples: [100] }),
      reverse: Type.Optional(Type.Number()),
      total: Type.Number({ examples: [101] }),
    }),
    cards: Type.Array(CardResumeSchema),
    id: Type.String({ examples: ['base1'] }),
    logo: Type.Optional(
      Type.String({ examples: ['https://assets.tcgdex.net/en/base/base1/logo'] }),
    ),
    name: Type.String({ examples: ['Base Set'] }),
    symbol: Type.Optional(
      Type.String({ examples: ['https://assets.tcgdex.net/univ/base/base1/symbol'] }),
    ),
  },
  { ref: 'Set' },
)

export type Set = Static<typeof SetSchema>

export const StringEndpointSchema = Type.Object(
  { cards: Type.Array(CardResumeSchema), name: Type.String() },
  { ref: 'StringEndpoint' },
)

export type StringEndpoint = Static<typeof StringEndpointSchema>
