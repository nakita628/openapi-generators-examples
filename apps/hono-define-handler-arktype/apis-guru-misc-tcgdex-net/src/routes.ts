import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const WeakResSchema = type(type({ type: 'string', 'value?': 'string' })).array()

export type WeakRes = typeof WeakResSchema.infer

export const SetResumeSchema = type({
  cardCount: type({ official: 'number', total: 'number' }),
  id: 'string',
  'logo?': 'string',
  name: 'string',
  'symbol?': 'string',
})

export type SetResume = typeof SetResumeSchema.infer

export const CardSchema = type({
  'abilities?': type(type({ 'effect?': 'string', 'name?': 'string', 'type?': 'string' })).array(),
  'attacks?': type(
    type({ 'cost?': 'string[]', 'damage?': 'number', 'effect?': 'string', name: 'string' }),
  ).array(),
  category: 'string',
  'description?': 'string',
  'dexId?': 'number[]',
  'energyType?': 'string',
  'evolveFrom?': 'string',
  'hp?': 'number',
  id: 'string',
  'illustrator?': 'string',
  'image?': 'string',
  'item?': type({ effect: 'string', name: 'string' }),
  legal: type({ 'expanded?': 'boolean', 'standard?': 'boolean' }),
  'level?': 'number',
  localId: 'string',
  name: 'string',
  rarity: 'string',
  'regulationMark?': 'string',
  'resistances?': type(WeakResSchema).array(),
  'retreat?': 'number',
  set: SetResumeSchema,
  'stage?': 'string',
  'suffix?': 'string',
  'trainerType?': 'string',
  'types?': 'string[]',
  'variants?': type({
    firstEdition: 'boolean',
    holo: 'boolean',
    normal: 'boolean',
    reverse: 'boolean',
    wPromo: 'boolean',
  }),
  'weaknesses?': type(WeakResSchema).array(),
})

export type Card = typeof CardSchema.infer

export const CardResumeSchema = type({
  id: 'string',
  'image?': 'string',
  localId: 'string',
  name: 'string',
})

export type CardResume = typeof CardResumeSchema.infer

export const SerieSchema = type({
  id: 'string',
  'logo?': 'string',
  name: 'string',
  sets: type(SetResumeSchema).array(),
})

export type Serie = typeof SerieSchema.infer

export const SerieResumeSchema = type({ id: 'string', 'logo?': 'string', name: 'string' })

export type SerieResume = typeof SerieResumeSchema.infer

export const SetSchema = type({
  cardCount: type({
    'firstEd?': 'number',
    'holo?': 'number',
    'normal?': 'number',
    official: 'number',
    'reverse?': 'number',
    total: 'number',
  }),
  cards: type(CardResumeSchema).array(),
  id: 'string',
  'logo?': 'string',
  name: 'string',
  'symbol?': 'string',
})

export type Set = typeof SetSchema.infer

export const StringEndpointSchema = type({ cards: type(CardResumeSchema).array(), name: 'string' })

export type StringEndpoint = typeof StringEndpointSchema.infer

export const getCardsHandler = defineHandler({
  response: { '~standard': type(CardResumeSchema).array()['~standard'] },
})

export const getCardsCardIdHandler = defineHandler({
  param: { '~standard': type({ cardId: 'string' })['~standard'] },
  response: { '~standard': CardSchema['~standard'] },
})

export const getCategoriesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getCategoriesCategoryHandler = defineHandler({
  param: { '~standard': type({ category: 'string' })['~standard'] },
  response: { '~standard': StringEndpointSchema['~standard'] },
})

export const getDexIdsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getDexIdsDexIdHandler = defineHandler({
  param: { '~standard': type({ dexId: 'string' })['~standard'] },
  response: { '~standard': type(CardResumeSchema).array()['~standard'] },
})

export const getEnergyTypesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getEnergyTypesEnergyTypeHandler = defineHandler({
  param: { '~standard': type({ 'energy-type': 'string' })['~standard'] },
  response: { '~standard': type(CardResumeSchema).array()['~standard'] },
})

export const getHpHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getHpHpHandler = defineHandler({
  param: { '~standard': type({ hp: 'string' })['~standard'] },
  response: { '~standard': StringEndpointSchema['~standard'] },
})

export const getIllustratorsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getIllustratorsIllustratorHandler = defineHandler({
  param: { '~standard': type({ illustrator: 'string' })['~standard'] },
  response: { '~standard': StringEndpointSchema['~standard'] },
})

export const getRaritiesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getRaritiesRarityHandler = defineHandler({
  param: { '~standard': type({ rarity: 'string' })['~standard'] },
  response: { '~standard': StringEndpointSchema['~standard'] },
})

export const getRegulationMarksHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getRegulationMarksRegulationMarkHandler = defineHandler({
  param: { '~standard': type({ 'regulation-mark': 'string' })['~standard'] },
  response: { '~standard': type(CardResumeSchema).array()['~standard'] },
})

export const getRetreatsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getRetreatsRetreatHandler = defineHandler({
  param: { '~standard': type({ retreat: 'string' })['~standard'] },
  response: { '~standard': StringEndpointSchema['~standard'] },
})

export const getSeriesHandler = defineHandler({
  response: { '~standard': type(SerieResumeSchema).array()['~standard'] },
})

export const getSeriesSerieHandler = defineHandler({
  param: { '~standard': type({ serie: 'string' })['~standard'] },
  response: { '~standard': SerieSchema['~standard'] },
})

export const getSetsHandler = defineHandler({
  response: { '~standard': type(SetResumeSchema).array()['~standard'] },
})

export const getSetsSetHandler = defineHandler({
  param: { '~standard': type({ set: 'string' })['~standard'] },
  response: { '~standard': SetSchema['~standard'] },
})

export const getSetsSetCardLocalIdHandler = defineHandler({
  param: { '~standard': type({ set: 'string', cardLocalId: 'string' })['~standard'] },
  response: { '~standard': CardSchema['~standard'] },
})

export const getStagesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getStagesStageHandler = defineHandler({
  param: { '~standard': type({ stage: 'string' })['~standard'] },
  response: { '~standard': type(CardResumeSchema).array()['~standard'] },
})

export const getSuffixesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getSuffixesSuffixHandler = defineHandler({
  param: { '~standard': type({ suffix: 'string' })['~standard'] },
  response: { '~standard': type(CardResumeSchema).array()['~standard'] },
})

export const getTrainerTypesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getTrainerTypesTrainerTypeHandler = defineHandler({
  param: { '~standard': type({ 'trainer-type': 'string' })['~standard'] },
  response: { '~standard': type(CardResumeSchema).array()['~standard'] },
})

export const getTypesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getTypesTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  response: { '~standard': type(CardResumeSchema).array()['~standard'] },
})

export const getVariantsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getVariantsVariantHandler = defineHandler({
  param: { '~standard': type({ variant: 'string' })['~standard'] },
  response: { '~standard': type(CardResumeSchema).array()['~standard'] },
})
