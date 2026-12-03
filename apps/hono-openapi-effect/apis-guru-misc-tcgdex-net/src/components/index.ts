import { Schema } from 'effect'

export const WeakResSchema = Schema.Array(
  Schema.Struct({
    type: Schema.String.annotate({ jsonSchemaExamples: ['Psychic'] }),
    value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['x2'] })),
  }),
).annotate({ identifier: 'WeakRes' })

export type WeakRes = Schema.Schema.Type<typeof WeakResSchema>

export const SetResumeSchema = Schema.Struct({
  cardCount: Schema.Struct({
    official: Schema.Number.annotate({ jsonSchemaExamples: [100] }),
    total: Schema.Number.annotate({ jsonSchemaExamples: [101] }),
  }),
  id: Schema.String.annotate({ jsonSchemaExamples: ['base1'] }),
  logo: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://assets.tcgdex.net/en/base/base1/logo'],
    }),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Base Set'] }),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://assets.tcgdex.net/univ/base/base1/symbol'],
    }),
  ),
}).annotate({ identifier: 'SetResume' })

export type SetResume = Schema.Schema.Type<typeof SetResumeSchema>

export const CardSchema = Schema.Struct({
  abilities: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        effect: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['As often as you like...'] }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Damage Swap'] })),
        type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Poke-POWER'] })),
      }),
    ),
  ),
  attacks: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        cost: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        ),
        damage: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [30] })),
        effect: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Flip a coin. If heads, ...'] }),
        ),
        name: Schema.String.annotate({ jsonSchemaExamples: ['Confuse Ray'] }),
      }),
    ),
  ),
  category: Schema.String.annotate({ jsonSchemaExamples: ['Pokemon'] }),
  description: Schema.optionalKey(Schema.String),
  dexId: Schema.optionalKey(Schema.Array(Schema.Number)),
  energyType: Schema.optionalKey(Schema.String),
  evolveFrom: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Kadabra'] })),
  hp: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [80] })),
  id: Schema.String.annotate({ jsonSchemaExamples: ['base1-1'] }),
  illustrator: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Ken Sugimori'] })),
  image: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://assets.tcgdex.net/en/base/base1/1'] }),
  ),
  item: Schema.optionalKey(Schema.Struct({ effect: Schema.String, name: Schema.String })),
  legal: Schema.Struct({
    expanded: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    standard: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  }),
  level: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [30] })),
  localId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Alakazam'] }),
  rarity: Schema.String.annotate({ jsonSchemaExamples: ['Rare'] }),
  regulationMark: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['D'] })),
  resistances: Schema.optionalKey(Schema.Array(WeakResSchema)),
  retreat: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [3] })),
  set: SetResumeSchema,
  stage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Stage2'] })),
  suffix: Schema.optionalKey(Schema.String),
  trainerType: Schema.optionalKey(Schema.String),
  types: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Psychic'] })),
  ),
  variants: Schema.optionalKey(
    Schema.Struct({
      firstEdition: Schema.Boolean,
      holo: Schema.Boolean,
      normal: Schema.Boolean,
      reverse: Schema.Boolean,
      wPromo: Schema.Boolean,
    }),
  ),
  weaknesses: Schema.optionalKey(Schema.Array(WeakResSchema)),
}).annotate({ identifier: 'Card' })

export type Card = Schema.Schema.Type<typeof CardSchema>

export const CardResumeSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['base1-1'] }),
  image: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://assets.tcgdex.net/en/base/base1/1'] }),
  ),
  localId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Alakazam'] }),
}).annotate({ identifier: 'CardResume' })

export type CardResume = Schema.Schema.Type<typeof CardResumeSchema>

export const SerieSchema = Schema.Struct({
  id: Schema.String,
  logo: Schema.optionalKey(Schema.String),
  name: Schema.String,
  sets: Schema.Array(SetResumeSchema),
}).annotate({ identifier: 'Serie' })

export type Serie = Schema.Schema.Type<typeof SerieSchema>

export const SerieResumeSchema = Schema.Struct({
  id: Schema.String,
  logo: Schema.optionalKey(Schema.String),
  name: Schema.String,
}).annotate({ identifier: 'SerieResume' })

export type SerieResume = Schema.Schema.Type<typeof SerieResumeSchema>

export const SetSchema = Schema.Struct({
  cardCount: Schema.Struct({
    firstEd: Schema.optionalKey(Schema.Number),
    holo: Schema.optionalKey(Schema.Number),
    normal: Schema.optionalKey(Schema.Number),
    official: Schema.Number.annotate({ jsonSchemaExamples: [100] }),
    reverse: Schema.optionalKey(Schema.Number),
    total: Schema.Number.annotate({ jsonSchemaExamples: [101] }),
  }),
  cards: Schema.Array(CardResumeSchema),
  id: Schema.String.annotate({ jsonSchemaExamples: ['base1'] }),
  logo: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://assets.tcgdex.net/en/base/base1/logo'],
    }),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Base Set'] }),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://assets.tcgdex.net/univ/base/base1/symbol'],
    }),
  ),
}).annotate({ identifier: 'Set' })

export type Set = Schema.Schema.Type<typeof SetSchema>

export const StringEndpointSchema = Schema.Struct({
  cards: Schema.Array(CardResumeSchema),
  name: Schema.String,
}).annotate({ identifier: 'StringEndpoint' })

export type StringEndpoint = Schema.Schema.Type<typeof StringEndpointSchema>
