import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const WeakResSchema = v.array(
  v.object({
    type: v.pipe(v.string(), v.metadata({ examples: ['Psychic'] })),
    value: v.optional(v.pipe(v.string(), v.metadata({ examples: ['x2'] }))),
  }),
)

export type WeakRes = v.InferOutput<typeof WeakResSchema>

export const SetResumeSchema = v.object({
  cardCount: v.object({
    official: v.pipe(v.number(), v.metadata({ examples: [100] })),
    total: v.pipe(v.number(), v.metadata({ examples: [101] })),
  }),
  id: v.pipe(v.string(), v.metadata({ examples: ['base1'] })),
  logo: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['https://assets.tcgdex.net/en/base/base1/logo'] })),
  ),
  name: v.pipe(v.string(), v.metadata({ examples: ['Base Set'] })),
  symbol: v.optional(
    v.pipe(
      v.string(),
      v.metadata({ examples: ['https://assets.tcgdex.net/univ/base/base1/symbol'] }),
    ),
  ),
})

export type SetResume = v.InferOutput<typeof SetResumeSchema>

export const CardSchema = v.object({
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
})

export type Card = v.InferOutput<typeof CardSchema>

export const CardResumeSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['base1-1'] })),
  image: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['https://assets.tcgdex.net/en/base/base1/1'] })),
  ),
  localId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
  name: v.pipe(v.string(), v.metadata({ examples: ['Alakazam'] })),
})

export type CardResume = v.InferOutput<typeof CardResumeSchema>

export const SerieSchema = v.object({
  id: v.string(),
  logo: v.optional(v.string()),
  name: v.string(),
  sets: v.array(SetResumeSchema),
})

export type Serie = v.InferOutput<typeof SerieSchema>

export const SerieResumeSchema = v.object({
  id: v.string(),
  logo: v.optional(v.string()),
  name: v.string(),
})

export type SerieResume = v.InferOutput<typeof SerieResumeSchema>

export const SetSchema = v.object({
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
    v.pipe(v.string(), v.metadata({ examples: ['https://assets.tcgdex.net/en/base/base1/logo'] })),
  ),
  name: v.pipe(v.string(), v.metadata({ examples: ['Base Set'] })),
  symbol: v.optional(
    v.pipe(
      v.string(),
      v.metadata({ examples: ['https://assets.tcgdex.net/univ/base/base1/symbol'] }),
    ),
  ),
})

export type Set = v.InferOutput<typeof SetSchema>

export const StringEndpointSchema = v.object({ cards: v.array(CardResumeSchema), name: v.string() })

export type StringEndpoint = v.InferOutput<typeof StringEndpointSchema>

export const getCardsHandler = defineHandler({ response: v.array(CardResumeSchema) })

export const getCardsCardIdHandler = defineHandler({
  param: v.object({ cardId: v.string() }),
  response: CardSchema,
})

export const getCategoriesHandler = defineHandler({ response: v.array(v.string()) })

export const getCategoriesCategoryHandler = defineHandler({
  param: v.object({ category: v.string() }),
  response: StringEndpointSchema,
})

export const getDexIdsHandler = defineHandler({ response: v.array(v.string()) })

export const getDexIdsDexIdHandler = defineHandler({
  param: v.object({ dexId: v.string() }),
  response: v.array(CardResumeSchema),
})

export const getEnergyTypesHandler = defineHandler({ response: v.array(v.string()) })

export const getEnergyTypesEnergyTypeHandler = defineHandler({
  param: v.object({ 'energy-type': v.string() }),
  response: v.array(CardResumeSchema),
})

export const getHpHandler = defineHandler({ response: v.array(v.string()) })

export const getHpHpHandler = defineHandler({
  param: v.object({ hp: v.string() }),
  response: StringEndpointSchema,
})

export const getIllustratorsHandler = defineHandler({ response: v.array(v.string()) })

export const getIllustratorsIllustratorHandler = defineHandler({
  param: v.object({ illustrator: v.string() }),
  response: StringEndpointSchema,
})

export const getRaritiesHandler = defineHandler({ response: v.array(v.string()) })

export const getRaritiesRarityHandler = defineHandler({
  param: v.object({ rarity: v.string() }),
  response: StringEndpointSchema,
})

export const getRegulationMarksHandler = defineHandler({ response: v.array(v.string()) })

export const getRegulationMarksRegulationMarkHandler = defineHandler({
  param: v.object({ 'regulation-mark': v.string() }),
  response: v.array(CardResumeSchema),
})

export const getRetreatsHandler = defineHandler({ response: v.array(v.string()) })

export const getRetreatsRetreatHandler = defineHandler({
  param: v.object({ retreat: v.string() }),
  response: StringEndpointSchema,
})

export const getSeriesHandler = defineHandler({ response: v.array(SerieResumeSchema) })

export const getSeriesSerieHandler = defineHandler({
  param: v.object({ serie: v.string() }),
  response: SerieSchema,
})

export const getSetsHandler = defineHandler({ response: v.array(SetResumeSchema) })

export const getSetsSetHandler = defineHandler({
  param: v.object({ set: v.string() }),
  response: SetSchema,
})

export const getSetsSetCardLocalIdHandler = defineHandler({
  param: v.object({ set: v.string(), cardLocalId: v.string() }),
  response: CardSchema,
})

export const getStagesHandler = defineHandler({ response: v.array(v.string()) })

export const getStagesStageHandler = defineHandler({
  param: v.object({ stage: v.string() }),
  response: v.array(CardResumeSchema),
})

export const getSuffixesHandler = defineHandler({ response: v.array(v.string()) })

export const getSuffixesSuffixHandler = defineHandler({
  param: v.object({ suffix: v.string() }),
  response: v.array(CardResumeSchema),
})

export const getTrainerTypesHandler = defineHandler({ response: v.array(v.string()) })

export const getTrainerTypesTrainerTypeHandler = defineHandler({
  param: v.object({ 'trainer-type': v.string() }),
  response: v.array(CardResumeSchema),
})

export const getTypesHandler = defineHandler({ response: v.array(v.string()) })

export const getTypesTypeHandler = defineHandler({
  param: v.object({ type: v.string() }),
  response: v.array(CardResumeSchema),
})

export const getVariantsHandler = defineHandler({ response: v.array(v.string()) })

export const getVariantsVariantHandler = defineHandler({
  param: v.object({ variant: v.string() }),
  response: v.array(CardResumeSchema),
})
