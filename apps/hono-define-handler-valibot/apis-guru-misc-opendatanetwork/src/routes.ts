import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DataAvailabilitySchema = v.any()

export type DataAvailability = v.InferOutput<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = v.any()

export type DataConstraints = v.InferOutput<typeof DataConstraintsSchema>

export const DataValuesSchema = v.any()

export type DataValues = v.InferOutput<typeof DataValuesSchema>

export const EntityLookupSchema = v.any()

export type EntityLookup = v.InferOutput<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = v.any()

export type EntityRelationships = v.InferOutput<typeof EntityRelationshipsSchema>

export const MapCreationSchema = v.any()

export type MapCreation = v.InferOutput<typeof MapCreationSchema>

export const SearchDatasetsSchema = v.any()

export type SearchDatasets = v.InferOutput<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = v.any()

export type SearchQuestions = v.InferOutput<typeof SearchQuestionsSchema>

export const SuggestionsSchema = v.any()

export type Suggestions = v.InferOutput<typeof SuggestionsSchema>

export const getDataV1AvailabilityIndexHandler = defineHandler({
  query: v.object({ entity_id: v.string(), app_token: v.optional(v.string()) }),
  header: v.partial(v.object({ 'x-app-token': v.string() })),
})

export const getDataV1ConstraintVariableHandler = defineHandler({
  param: v.object({ variable: v.string() }),
  query: v.object({
    entity_id: v.string(),
    constraint: v.string(),
    app_token: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-app-token': v.string() })),
})

export const getDataV1MapNewHandler = defineHandler({
  query: v.object({
    variable: v.string(),
    entity_id: v.string(),
    constraint: v.optional(v.string()),
    app_token: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-app-token': v.string() })),
})

export const getDataV1ValuesHandler = defineHandler({
  query: v.object({
    variable: v.string(),
    entity_id: v.optional(v.string()),
    forecast: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    describe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    format: v.optional(v.literal('google')),
    app_token: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-app-token': v.string() })),
})

export const getEntityV1Handler = defineHandler({
  query: v.partial(
    v.object({
      entity_id: v.string(),
      entity_name: v.string(),
      entity_type: v.string(),
      app_token: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-app-token': v.string() })),
})

export const getEntityV1RelationHandler = defineHandler({
  param: v.object({ relation: v.picklist(['parent', 'child', 'sibling', 'peer']) }),
  query: v.object({
    entity_id: v.string(),
    variable_id: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    app_token: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-app-token': v.string() })),
})

export const getSearchV1DatasetHandler = defineHandler({
  query: v.object({
    entity_id: v.optional(v.string()),
    dataset_id: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    app_token: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-app-token': v.string() })),
})

export const getSearchV1QuestionHandler = defineHandler({
  query: v.object({
    query: v.string(),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    app_token: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-app-token': v.string() })),
})

export const getSuggestV1TypeHandler = defineHandler({
  param: v.object({ type: v.picklist(['entity', 'category', 'publisher', 'dataset', 'question']) }),
  query: v.object({
    query: v.string(),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    variable_id: v.optional(v.string()),
    app_token: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-app-token': v.string() })),
})
