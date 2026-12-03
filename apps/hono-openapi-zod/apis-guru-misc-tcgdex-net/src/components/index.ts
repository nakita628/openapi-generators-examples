import * as z from 'zod'

export const WeakResSchema = z
  .array(
    z.object({
      type: z.string().meta({ examples: ['Psychic'] }),
      value: z
        .string()
        .meta({ examples: ['x2'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'WeakRes' })

export type WeakRes = z.infer<typeof WeakResSchema>

export const SetResumeSchema = z
  .object({
    cardCount: z.object({
      official: z.number().meta({ examples: [100] }),
      total: z.number().meta({ examples: [101] }),
    }),
    id: z.string().meta({ examples: ['base1'] }),
    logo: z
      .string()
      .meta({ examples: ['https://assets.tcgdex.net/en/base/base1/logo'] })
      .exactOptional(),
    name: z.string().meta({ examples: ['Base Set'] }),
    symbol: z
      .string()
      .meta({ examples: ['https://assets.tcgdex.net/univ/base/base1/symbol'] })
      .exactOptional(),
  })
  .meta({ ref: 'SetResume' })

export type SetResume = z.infer<typeof SetResumeSchema>

export const CardSchema = z
  .object({
    abilities: z
      .array(
        z.object({
          effect: z
            .string()
            .meta({ examples: ['As often as you like...'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Damage Swap'] })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['Poke-POWER'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    attacks: z
      .array(
        z.object({
          cost: z.array(z.string().meta({ examples: [''] })).exactOptional(),
          damage: z
            .number()
            .meta({ examples: [30] })
            .exactOptional(),
          effect: z
            .string()
            .meta({ examples: ['Flip a coin. If heads, ...'] })
            .exactOptional(),
          name: z.string().meta({ examples: ['Confuse Ray'] }),
        }),
      )
      .exactOptional(),
    category: z.string().meta({ examples: ['Pokemon'] }),
    description: z.string().exactOptional(),
    dexId: z.array(z.number()).exactOptional(),
    energyType: z.string().exactOptional(),
    evolveFrom: z
      .string()
      .meta({ examples: ['Kadabra'] })
      .exactOptional(),
    hp: z
      .number()
      .meta({ examples: [80] })
      .exactOptional(),
    id: z.string().meta({ examples: ['base1-1'] }),
    illustrator: z
      .string()
      .meta({ examples: ['Ken Sugimori'] })
      .exactOptional(),
    image: z
      .string()
      .meta({ examples: ['https://assets.tcgdex.net/en/base/base1/1'] })
      .exactOptional(),
    item: z.object({ effect: z.string(), name: z.string() }).exactOptional(),
    legal: z.object({
      expanded: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      standard: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
    level: z
      .number()
      .meta({ examples: [30] })
      .exactOptional(),
    localId: z.string().meta({ examples: ['1'] }),
    name: z.string().meta({ examples: ['Alakazam'] }),
    rarity: z.string().meta({ examples: ['Rare'] }),
    regulationMark: z
      .string()
      .meta({ examples: ['D'] })
      .exactOptional(),
    resistances: z.array(WeakResSchema).exactOptional(),
    retreat: z
      .number()
      .meta({ examples: [3] })
      .exactOptional(),
    set: SetResumeSchema,
    stage: z
      .string()
      .meta({ examples: ['Stage2'] })
      .exactOptional(),
    suffix: z.string().exactOptional(),
    trainerType: z.string().exactOptional(),
    types: z.array(z.string().meta({ examples: ['Psychic'] })).exactOptional(),
    variants: z
      .object({
        firstEdition: z.boolean(),
        holo: z.boolean(),
        normal: z.boolean(),
        reverse: z.boolean(),
        wPromo: z.boolean(),
      })
      .exactOptional(),
    weaknesses: z.array(WeakResSchema).exactOptional(),
  })
  .meta({ ref: 'Card' })

export type Card = z.infer<typeof CardSchema>

export const CardResumeSchema = z
  .object({
    id: z.string().meta({ examples: ['base1-1'] }),
    image: z
      .string()
      .meta({ examples: ['https://assets.tcgdex.net/en/base/base1/1'] })
      .exactOptional(),
    localId: z.string().meta({ examples: ['1'] }),
    name: z.string().meta({ examples: ['Alakazam'] }),
  })
  .meta({ ref: 'CardResume' })

export type CardResume = z.infer<typeof CardResumeSchema>

export const SerieSchema = z
  .object({
    id: z.string(),
    logo: z.string().exactOptional(),
    name: z.string(),
    sets: z.array(SetResumeSchema),
  })
  .meta({ ref: 'Serie' })

export type Serie = z.infer<typeof SerieSchema>

export const SerieResumeSchema = z
  .object({ id: z.string(), logo: z.string().exactOptional(), name: z.string() })
  .meta({ ref: 'SerieResume' })

export type SerieResume = z.infer<typeof SerieResumeSchema>

export const SetSchema = z
  .object({
    cardCount: z.object({
      firstEd: z.number().exactOptional(),
      holo: z.number().exactOptional(),
      normal: z.number().exactOptional(),
      official: z.number().meta({ examples: [100] }),
      reverse: z.number().exactOptional(),
      total: z.number().meta({ examples: [101] }),
    }),
    cards: z.array(CardResumeSchema),
    id: z.string().meta({ examples: ['base1'] }),
    logo: z
      .string()
      .meta({ examples: ['https://assets.tcgdex.net/en/base/base1/logo'] })
      .exactOptional(),
    name: z.string().meta({ examples: ['Base Set'] }),
    symbol: z
      .string()
      .meta({ examples: ['https://assets.tcgdex.net/univ/base/base1/symbol'] })
      .exactOptional(),
  })
  .meta({ ref: 'Set' })

export type Set = z.infer<typeof SetSchema>

export const StringEndpointSchema = z
  .object({ cards: z.array(CardResumeSchema), name: z.string() })
  .meta({ ref: 'StringEndpoint' })

export type StringEndpoint = z.infer<typeof StringEndpointSchema>
