import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DataAvailabilitySchema = z.any()

export type DataAvailability = z.infer<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = z.any()

export type DataConstraints = z.infer<typeof DataConstraintsSchema>

export const DataValuesSchema = z.any()

export type DataValues = z.infer<typeof DataValuesSchema>

export const EntityLookupSchema = z.any()

export type EntityLookup = z.infer<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = z.any()

export type EntityRelationships = z.infer<typeof EntityRelationshipsSchema>

export const MapCreationSchema = z.any()

export type MapCreation = z.infer<typeof MapCreationSchema>

export const SearchDatasetsSchema = z.any()

export type SearchDatasets = z.infer<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = z.any()

export type SearchQuestions = z.infer<typeof SearchQuestionsSchema>

export const SuggestionsSchema = z.any()

export type Suggestions = z.infer<typeof SuggestionsSchema>

export const getDataV1AvailabilityIndexHandler = defineHandler({
  query: z.object({ entity_id: z.string(), app_token: z.string().exactOptional() }),
  header: z.object({ 'x-app-token': z.string().exactOptional() }),
})

export const getDataV1ConstraintVariableHandler = defineHandler({
  param: z.object({ variable: z.string() }),
  query: z.object({
    entity_id: z.string(),
    constraint: z.string(),
    app_token: z.string().exactOptional(),
  }),
  header: z.object({ 'x-app-token': z.string().exactOptional() }),
})

export const getDataV1MapNewHandler = defineHandler({
  query: z.object({
    variable: z.string(),
    entity_id: z.string(),
    constraint: z.string().exactOptional(),
    app_token: z.string().exactOptional(),
  }),
  header: z.object({ 'x-app-token': z.string().exactOptional() }),
})

export const getDataV1ValuesHandler = defineHandler({
  query: z.object({
    variable: z.string(),
    entity_id: z.string().exactOptional(),
    forecast: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    describe: z.stringbool().exactOptional(),
    format: z.literal('google').exactOptional(),
    app_token: z.string().exactOptional(),
  }),
  header: z.object({ 'x-app-token': z.string().exactOptional() }),
})

export const getEntityV1Handler = defineHandler({
  query: z.object({
    entity_id: z.string().exactOptional(),
    entity_name: z.string().exactOptional(),
    entity_type: z.string().exactOptional(),
    app_token: z.string().exactOptional(),
  }),
  header: z.object({ 'x-app-token': z.string().exactOptional() }),
})

export const getEntityV1RelationHandler = defineHandler({
  param: z.object({ relation: z.enum(['parent', 'child', 'sibling', 'peer']) }),
  query: z.object({
    entity_id: z.string(),
    variable_id: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    app_token: z.string().exactOptional(),
  }),
  header: z.object({ 'x-app-token': z.string().exactOptional() }),
})

export const getSearchV1DatasetHandler = defineHandler({
  query: z.object({
    entity_id: z.string().exactOptional(),
    dataset_id: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    app_token: z.string().exactOptional(),
  }),
  header: z.object({ 'x-app-token': z.string().exactOptional() }),
})

export const getSearchV1QuestionHandler = defineHandler({
  query: z.object({
    query: z.string(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(10)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    app_token: z.string().exactOptional(),
  }),
  header: z.object({ 'x-app-token': z.string().exactOptional() }),
})

export const getSuggestV1TypeHandler = defineHandler({
  param: z.object({ type: z.enum(['entity', 'category', 'publisher', 'dataset', 'question']) }),
  query: z.object({
    query: z.string(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(5)
      .exactOptional(),
    variable_id: z.string().exactOptional(),
    app_token: z.string().exactOptional(),
  }),
  header: z.object({ 'x-app-token': z.string().exactOptional() }),
})
