import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DataAvailabilitySchema = type('unknown')

export type DataAvailability = typeof DataAvailabilitySchema.infer

export const DataConstraintsSchema = type('unknown')

export type DataConstraints = typeof DataConstraintsSchema.infer

export const DataValuesSchema = type('unknown')

export type DataValues = typeof DataValuesSchema.infer

export const EntityLookupSchema = type('unknown')

export type EntityLookup = typeof EntityLookupSchema.infer

export const EntityRelationshipsSchema = type('unknown')

export type EntityRelationships = typeof EntityRelationshipsSchema.infer

export const MapCreationSchema = type('unknown')

export type MapCreation = typeof MapCreationSchema.infer

export const SearchDatasetsSchema = type('unknown')

export type SearchDatasets = typeof SearchDatasetsSchema.infer

export const SearchQuestionsSchema = type('unknown')

export type SearchQuestions = typeof SearchQuestionsSchema.infer

export const SuggestionsSchema = type('unknown')

export type Suggestions = typeof SuggestionsSchema.infer

export const getDataV1AvailabilityIndexHandler = defineHandler({
  query: { '~standard': type({ entity_id: 'string', 'app_token?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-app-token?': 'string' })['~standard'] },
})

export const getDataV1ConstraintVariableHandler = defineHandler({
  param: { '~standard': type({ variable: 'string' })['~standard'] },
  query: {
    '~standard': type({ entity_id: 'string', constraint: 'string', 'app_token?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'x-app-token?': 'string' })['~standard'] },
})

export const getDataV1MapNewHandler = defineHandler({
  query: {
    '~standard': type({
      variable: 'string',
      entity_id: 'string',
      'constraint?': 'string',
      'app_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-app-token?': 'string' })['~standard'] },
})

export const getDataV1ValuesHandler = defineHandler({
  query: {
    '~standard': type({
      variable: 'string',
      'entity_id?': 'string',
      'forecast?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'describe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': "'google'",
      'app_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-app-token?': 'string' })['~standard'] },
})

export const getEntityV1Handler = defineHandler({
  query: {
    '~standard': type({
      'entity_id?': 'string',
      'entity_name?': 'string',
      'entity_type?': 'string',
      'app_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-app-token?': 'string' })['~standard'] },
})

export const getEntityV1RelationHandler = defineHandler({
  param: {
    '~standard': type({ relation: "'parent' | 'child' | 'sibling' | 'peer'" })['~standard'],
  },
  query: {
    '~standard': type({
      entity_id: 'string',
      'variable_id?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'app_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-app-token?': 'string' })['~standard'] },
})

export const getSearchV1DatasetHandler = defineHandler({
  query: {
    '~standard': type({
      'entity_id?': 'string',
      'dataset_id?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'app_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-app-token?': 'string' })['~standard'] },
})

export const getSearchV1QuestionHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'app_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-app-token?': 'string' })['~standard'] },
})

export const getSuggestV1TypeHandler = defineHandler({
  param: {
    '~standard': type({ type: "'entity' | 'category' | 'publisher' | 'dataset' | 'question'" })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      query: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'variable_id?': 'string',
      'app_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-app-token?': 'string' })['~standard'] },
})
