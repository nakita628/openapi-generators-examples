import { t } from 'elysia'

export const WeakResSchema = t.Array(
  t.Object({
    type: t.String({ example: 'Psychic' }),
    value: t.Optional(t.String({ example: 'x2' })),
  }),
)

export const SetResumeSchema = t.Object({
  cardCount: t.Object({ official: t.Number({ example: 100 }), total: t.Number({ example: 101 }) }),
  id: t.String({ example: 'base1' }),
  logo: t.Optional(t.String({ example: 'https://assets.tcgdex.net/en/base/base1/logo' })),
  name: t.String({ example: 'Base Set' }),
  symbol: t.Optional(t.String({ example: 'https://assets.tcgdex.net/univ/base/base1/symbol' })),
})

export const CardSchema = t.Object({
  abilities: t.Optional(
    t.Array(
      t.Object({
        effect: t.Optional(t.String({ example: 'As often as you like...' })),
        name: t.Optional(t.String({ example: 'Damage Swap' })),
        type: t.Optional(t.String({ example: 'Poke-POWER' })),
      }),
    ),
  ),
  attacks: t.Optional(
    t.Array(
      t.Object({
        cost: t.Optional(t.Array(t.String({ example: '' }))),
        damage: t.Optional(t.Number({ example: 30 })),
        effect: t.Optional(t.String({ example: 'Flip a coin. If heads, ...' })),
        name: t.String({ example: 'Confuse Ray' }),
      }),
    ),
  ),
  category: t.String({ example: 'Pokemon' }),
  description: t.Optional(t.String()),
  dexId: t.Optional(t.Array(t.Number())),
  energyType: t.Optional(t.String()),
  evolveFrom: t.Optional(t.String({ example: 'Kadabra' })),
  hp: t.Optional(t.Number({ example: 80 })),
  id: t.String({ example: 'base1-1' }),
  illustrator: t.Optional(t.String({ example: 'Ken Sugimori' })),
  image: t.Optional(t.String({ example: 'https://assets.tcgdex.net/en/base/base1/1' })),
  item: t.Optional(t.Object({ effect: t.String(), name: t.String() })),
  legal: t.Object({
    expanded: t.Optional(t.Boolean({ example: false })),
    standard: t.Optional(t.Boolean({ example: false })),
  }),
  level: t.Optional(t.Number({ example: 30 })),
  localId: t.String({ example: '1' }),
  name: t.String({ example: 'Alakazam' }),
  rarity: t.String({ example: 'Rare' }),
  regulationMark: t.Optional(t.String({ example: 'D' })),
  resistances: t.Optional(t.Array(WeakResSchema)),
  retreat: t.Optional(t.Number({ example: 3 })),
  set: SetResumeSchema,
  stage: t.Optional(t.String({ example: 'Stage2' })),
  suffix: t.Optional(t.String()),
  trainerType: t.Optional(t.String()),
  types: t.Optional(t.Array(t.String({ example: 'Psychic' }))),
  variants: t.Optional(
    t.Object({
      firstEdition: t.Boolean(),
      holo: t.Boolean(),
      normal: t.Boolean(),
      reverse: t.Boolean(),
      wPromo: t.Boolean(),
    }),
  ),
  weaknesses: t.Optional(t.Array(WeakResSchema)),
})

export const CardResumeSchema = t.Object({
  id: t.String({ example: 'base1-1' }),
  image: t.Optional(t.String({ example: 'https://assets.tcgdex.net/en/base/base1/1' })),
  localId: t.String({ example: '1' }),
  name: t.String({ example: 'Alakazam' }),
})

export const SerieSchema = t.Object({
  id: t.String(),
  logo: t.Optional(t.String()),
  name: t.String(),
  sets: t.Array(SetResumeSchema),
})

export const SerieResumeSchema = t.Object({
  id: t.String(),
  logo: t.Optional(t.String()),
  name: t.String(),
})

export const SetSchema = t.Object({
  cardCount: t.Object({
    firstEd: t.Optional(t.Number()),
    holo: t.Optional(t.Number()),
    normal: t.Optional(t.Number()),
    official: t.Number({ example: 100 }),
    reverse: t.Optional(t.Number()),
    total: t.Number({ example: 101 }),
  }),
  cards: t.Array(CardResumeSchema),
  id: t.String({ example: 'base1' }),
  logo: t.Optional(t.String({ example: 'https://assets.tcgdex.net/en/base/base1/logo' })),
  name: t.String({ example: 'Base Set' }),
  symbol: t.Optional(t.String({ example: 'https://assets.tcgdex.net/univ/base/base1/symbol' })),
})

export const StringEndpointSchema = t.Object({ cards: t.Array(CardResumeSchema), name: t.String() })
