import * as v from 'valibot'

export const WeakResSchema = v.pipe(
  v.array(
    v.object({
      type: v.pipe(v.string(), v.metadata({ examples: ['Psychic'] })),
      value: v.optional(v.pipe(v.string(), v.metadata({ examples: ['x2'] }))),
    }),
  ),
  v.metadata({ ref: 'WeakRes' }),
)

export type WeakRes = v.InferOutput<typeof WeakResSchema>

export const SetResumeSchema = v.pipe(
  v.object({
    cardCount: v.object({
      official: v.pipe(v.number(), v.metadata({ examples: [100] })),
      total: v.pipe(v.number(), v.metadata({ examples: [101] })),
    }),
    id: v.pipe(v.string(), v.metadata({ examples: ['base1'] })),
    logo: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['https://assets.tcgdex.net/en/base/base1/logo'] }),
      ),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Base Set'] })),
    symbol: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['https://assets.tcgdex.net/univ/base/base1/symbol'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'SetResume' }),
)

export type SetResume = v.InferOutput<typeof SetResumeSchema>

export const CardSchema = v.pipe(
  v.object({
    abilities: v.optional(
      v.array(
        v.partial(
          v.object({
            effect: v.pipe(v.string(), v.metadata({ examples: ['As often as you like...'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['Damage Swap'] })),
            type: v.pipe(v.string(), v.metadata({ examples: ['Poke-POWER'] })),
          }),
        ),
      ),
    ),
    attacks: v.optional(
      v.array(
        v.object({
          cost: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: [''] })))),
          damage: v.optional(v.pipe(v.number(), v.metadata({ examples: [30] }))),
          effect: v.optional(
            v.pipe(v.string(), v.metadata({ examples: ['Flip a coin. If heads, ...'] })),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Confuse Ray'] })),
        }),
      ),
    ),
    category: v.pipe(v.string(), v.metadata({ examples: ['Pokemon'] })),
    description: v.optional(v.string()),
    dexId: v.optional(v.array(v.number())),
    energyType: v.optional(v.string()),
    evolveFrom: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Kadabra'] }))),
    hp: v.optional(v.pipe(v.number(), v.metadata({ examples: [80] }))),
    id: v.pipe(v.string(), v.metadata({ examples: ['base1-1'] })),
    illustrator: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ken Sugimori'] }))),
    image: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['https://assets.tcgdex.net/en/base/base1/1'] })),
    ),
    item: v.optional(v.object({ effect: v.string(), name: v.string() })),
    legal: v.partial(
      v.object({
        expanded: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        standard: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      }),
    ),
    level: v.optional(v.pipe(v.number(), v.metadata({ examples: [30] }))),
    localId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Alakazam'] })),
    rarity: v.pipe(v.string(), v.metadata({ examples: ['Rare'] })),
    regulationMark: v.optional(v.pipe(v.string(), v.metadata({ examples: ['D'] }))),
    resistances: v.optional(v.array(WeakResSchema)),
    retreat: v.optional(v.pipe(v.number(), v.metadata({ examples: [3] }))),
    set: SetResumeSchema,
    stage: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stage2'] }))),
    suffix: v.optional(v.string()),
    trainerType: v.optional(v.string()),
    types: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['Psychic'] })))),
    variants: v.optional(
      v.object({
        firstEdition: v.boolean(),
        holo: v.boolean(),
        normal: v.boolean(),
        reverse: v.boolean(),
        wPromo: v.boolean(),
      }),
    ),
    weaknesses: v.optional(v.array(WeakResSchema)),
  }),
  v.metadata({ ref: 'Card' }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const CardResumeSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['base1-1'] })),
    image: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['https://assets.tcgdex.net/en/base/base1/1'] })),
    ),
    localId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Alakazam'] })),
  }),
  v.metadata({ ref: 'CardResume' }),
)

export type CardResume = v.InferOutput<typeof CardResumeSchema>

export const SerieSchema = v.pipe(
  v.object({
    id: v.string(),
    logo: v.optional(v.string()),
    name: v.string(),
    sets: v.array(SetResumeSchema),
  }),
  v.metadata({ ref: 'Serie' }),
)

export type Serie = v.InferOutput<typeof SerieSchema>

export const SerieResumeSchema = v.pipe(
  v.object({ id: v.string(), logo: v.optional(v.string()), name: v.string() }),
  v.metadata({ ref: 'SerieResume' }),
)

export type SerieResume = v.InferOutput<typeof SerieResumeSchema>

export const SetSchema = v.pipe(
  v.object({
    cardCount: v.object({
      firstEd: v.optional(v.number()),
      holo: v.optional(v.number()),
      normal: v.optional(v.number()),
      official: v.pipe(v.number(), v.metadata({ examples: [100] })),
      reverse: v.optional(v.number()),
      total: v.pipe(v.number(), v.metadata({ examples: [101] })),
    }),
    cards: v.array(CardResumeSchema),
    id: v.pipe(v.string(), v.metadata({ examples: ['base1'] })),
    logo: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['https://assets.tcgdex.net/en/base/base1/logo'] }),
      ),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Base Set'] })),
    symbol: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['https://assets.tcgdex.net/univ/base/base1/symbol'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'Set' }),
)

export type Set = v.InferOutput<typeof SetSchema>

export const StringEndpointSchema = v.pipe(
  v.object({ cards: v.array(CardResumeSchema), name: v.string() }),
  v.metadata({ ref: 'StringEndpoint' }),
)

export type StringEndpoint = v.InferOutput<typeof StringEndpointSchema>
