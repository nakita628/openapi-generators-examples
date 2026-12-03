import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const WeakResSchema = type(type({ type: 'string', 'value?': 'string' }))
  .array()
  .configure({ ref: 'WeakRes' })

export type WeakRes = typeof WeakResSchema.infer

export const SetResumeSchema = type({
  cardCount: type({ official: 'number', total: 'number' }),
  id: 'string',
  'logo?': 'string',
  name: 'string',
  'symbol?': 'string',
}).configure({ ref: 'SetResume' })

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
}).configure({ ref: 'Card' })

export type Card = typeof CardSchema.infer

export const CardResumeSchema = type({
  id: 'string',
  'image?': 'string',
  localId: 'string',
  name: 'string',
}).configure({ ref: 'CardResume' })

export type CardResume = typeof CardResumeSchema.infer

export const SerieSchema = type({
  id: 'string',
  'logo?': 'string',
  name: 'string',
  sets: type(SetResumeSchema).array(),
}).configure({ ref: 'Serie' })

export type Serie = typeof SerieSchema.infer

export const SerieResumeSchema = type({
  id: 'string',
  'logo?': 'string',
  name: 'string',
}).configure({ ref: 'SerieResume' })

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
}).configure({ ref: 'Set' })

export type Set = typeof SetSchema.infer

export const StringEndpointSchema = type({
  cards: type(CardResumeSchema).array(),
  name: 'string',
}).configure({ ref: 'StringEndpoint' })

export type StringEndpoint = typeof StringEndpointSchema.infer
