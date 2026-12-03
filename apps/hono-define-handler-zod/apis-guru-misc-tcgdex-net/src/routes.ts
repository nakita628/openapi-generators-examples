import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const WeakResSchema = z.array(
  z.object({
    type: z.string().meta({ examples: ['Psychic'] }),
    value: z
      .string()
      .meta({ examples: ['x2'] })
      .exactOptional(),
  }),
)

export type WeakRes = z.infer<typeof WeakResSchema>

export const SetResumeSchema = z.object({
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

export type SetResume = z.infer<typeof SetResumeSchema>

export const CardSchema = z.object({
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

export type Card = z.infer<typeof CardSchema>

export const CardResumeSchema = z.object({
  id: z.string().meta({ examples: ['base1-1'] }),
  image: z
    .string()
    .meta({ examples: ['https://assets.tcgdex.net/en/base/base1/1'] })
    .exactOptional(),
  localId: z.string().meta({ examples: ['1'] }),
  name: z.string().meta({ examples: ['Alakazam'] }),
})

export type CardResume = z.infer<typeof CardResumeSchema>

export const SerieSchema = z.object({
  id: z.string(),
  logo: z.string().exactOptional(),
  name: z.string(),
  sets: z.array(SetResumeSchema),
})

export type Serie = z.infer<typeof SerieSchema>

export const SerieResumeSchema = z.object({
  id: z.string(),
  logo: z.string().exactOptional(),
  name: z.string(),
})

export type SerieResume = z.infer<typeof SerieResumeSchema>

export const SetSchema = z.object({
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

export type Set = z.infer<typeof SetSchema>

export const StringEndpointSchema = z.object({ cards: z.array(CardResumeSchema), name: z.string() })

export type StringEndpoint = z.infer<typeof StringEndpointSchema>

export const getCardsHandler = defineHandler({ response: z.array(CardResumeSchema) })

export const getCardsCardIdHandler = defineHandler({
  param: z.object({ cardId: z.string() }),
  response: CardSchema,
})

export const getCategoriesHandler = defineHandler({ response: z.array(z.string()) })

export const getCategoriesCategoryHandler = defineHandler({
  param: z.object({ category: z.string() }),
  response: StringEndpointSchema,
})

export const getDexIdsHandler = defineHandler({ response: z.array(z.string()) })

export const getDexIdsDexIdHandler = defineHandler({
  param: z.object({ dexId: z.string() }),
  response: z.array(CardResumeSchema),
})

export const getEnergyTypesHandler = defineHandler({ response: z.array(z.string()) })

export const getEnergyTypesEnergyTypeHandler = defineHandler({
  param: z.object({ 'energy-type': z.string() }),
  response: z.array(CardResumeSchema),
})

export const getHpHandler = defineHandler({ response: z.array(z.string()) })

export const getHpHpHandler = defineHandler({
  param: z.object({ hp: z.string() }),
  response: StringEndpointSchema,
})

export const getIllustratorsHandler = defineHandler({ response: z.array(z.string()) })

export const getIllustratorsIllustratorHandler = defineHandler({
  param: z.object({ illustrator: z.string() }),
  response: StringEndpointSchema,
})

export const getRaritiesHandler = defineHandler({ response: z.array(z.string()) })

export const getRaritiesRarityHandler = defineHandler({
  param: z.object({ rarity: z.string() }),
  response: StringEndpointSchema,
})

export const getRegulationMarksHandler = defineHandler({ response: z.array(z.string()) })

export const getRegulationMarksRegulationMarkHandler = defineHandler({
  param: z.object({ 'regulation-mark': z.string() }),
  response: z.array(CardResumeSchema),
})

export const getRetreatsHandler = defineHandler({ response: z.array(z.string()) })

export const getRetreatsRetreatHandler = defineHandler({
  param: z.object({ retreat: z.string() }),
  response: StringEndpointSchema,
})

export const getSeriesHandler = defineHandler({ response: z.array(SerieResumeSchema) })

export const getSeriesSerieHandler = defineHandler({
  param: z.object({ serie: z.string() }),
  response: SerieSchema,
})

export const getSetsHandler = defineHandler({ response: z.array(SetResumeSchema) })

export const getSetsSetHandler = defineHandler({
  param: z.object({ set: z.string() }),
  response: SetSchema,
})

export const getSetsSetCardLocalIdHandler = defineHandler({
  param: z.object({ set: z.string(), cardLocalId: z.string() }),
  response: CardSchema,
})

export const getStagesHandler = defineHandler({ response: z.array(z.string()) })

export const getStagesStageHandler = defineHandler({
  param: z.object({ stage: z.string() }),
  response: z.array(CardResumeSchema),
})

export const getSuffixesHandler = defineHandler({ response: z.array(z.string()) })

export const getSuffixesSuffixHandler = defineHandler({
  param: z.object({ suffix: z.string() }),
  response: z.array(CardResumeSchema),
})

export const getTrainerTypesHandler = defineHandler({ response: z.array(z.string()) })

export const getTrainerTypesTrainerTypeHandler = defineHandler({
  param: z.object({ 'trainer-type': z.string() }),
  response: z.array(CardResumeSchema),
})

export const getTypesHandler = defineHandler({ response: z.array(z.string()) })

export const getTypesTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  response: z.array(CardResumeSchema),
})

export const getVariantsHandler = defineHandler({ response: z.array(z.string()) })

export const getVariantsVariantHandler = defineHandler({
  param: z.object({ variant: z.string() }),
  response: z.array(CardResumeSchema),
})
