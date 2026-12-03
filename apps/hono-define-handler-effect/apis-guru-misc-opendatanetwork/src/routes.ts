import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DataAvailabilitySchema = Schema.Unknown

export type DataAvailability = Schema.Schema.Type<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = Schema.Unknown

export type DataConstraints = Schema.Schema.Type<typeof DataConstraintsSchema>

export const DataValuesSchema = Schema.Unknown

export type DataValues = Schema.Schema.Type<typeof DataValuesSchema>

export const EntityLookupSchema = Schema.Unknown

export type EntityLookup = Schema.Schema.Type<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = Schema.Unknown

export type EntityRelationships = Schema.Schema.Type<typeof EntityRelationshipsSchema>

export const MapCreationSchema = Schema.Unknown

export type MapCreation = Schema.Schema.Type<typeof MapCreationSchema>

export const SearchDatasetsSchema = Schema.Unknown

export type SearchDatasets = Schema.Schema.Type<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = Schema.Unknown

export type SearchQuestions = Schema.Schema.Type<typeof SearchQuestionsSchema>

export const SuggestionsSchema = Schema.Unknown

export type Suggestions = Schema.Schema.Type<typeof SuggestionsSchema>

export const getDataV1AvailabilityIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ entity_id: Schema.String, app_token: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDataV1ConstraintVariableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variable: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity_id: Schema.String,
      constraint: Schema.String,
      app_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDataV1MapNewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      variable: Schema.String,
      entity_id: Schema.String,
      constraint: Schema.optionalKey(Schema.String),
      app_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDataV1ValuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      variable: Schema.String,
      entity_id: Schema.optionalKey(Schema.String),
      forecast: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      describe: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      format: Schema.optionalKey(Schema.Literal('google')),
      app_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getEntityV1Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity_id: Schema.optionalKey(Schema.String),
      entity_name: Schema.optionalKey(Schema.String),
      entity_type: Schema.optionalKey(Schema.String),
      app_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getEntityV1RelationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ relation: Schema.Literals(['parent', 'child', 'sibling', 'peer']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity_id: Schema.String,
      variable_id: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      app_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSearchV1DatasetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity_id: Schema.optionalKey(Schema.String),
      dataset_id: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      app_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSearchV1QuestionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      app_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSuggestV1TypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['entity', 'category', 'publisher', 'dataset', 'question']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
      variable_id: Schema.optionalKey(Schema.String),
      app_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
  ),
})
