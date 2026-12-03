import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ArcSchema = Schema.Struct({
  dir: Schema.String,
  end: Schema.Number.check(Schema.isInt()),
  label: Schema.String,
  start: Schema.Number.check(Schema.isInt()),
  text: Schema.String,
})

export type Arc = Schema.Schema.Type<typeof ArcSchema>

export const WordSchema = Schema.Struct({ tag: Schema.String, text: Schema.String })

export type Word = Schema.Schema.Type<typeof WordSchema>

export const DependenciesOutSchema = Schema.Struct({
  arcs: Schema.Array(ArcSchema),
  words: Schema.Array(WordSchema),
})

export type DependenciesOut = Schema.Schema.Type<typeof DependenciesOutSchema>

export const EntityOutSchema = Schema.Struct({
  end: Schema.Number.check(Schema.isInt()),
  start: Schema.Number.check(Schema.isInt()),
  text: Schema.String,
  type: Schema.String,
})

export type EntityOut = Schema.Schema.Type<typeof EntityOutSchema>

export const EntitiesOutSchema = Schema.Struct({ entities: Schema.Array(EntityOutSchema) })

export type EntitiesOut = Schema.Schema.Type<typeof EntitiesOutSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const SentenceDependencyOutSchema = Schema.Struct({
  dependencies: DependenciesOutSchema,
  sentence: Schema.String,
})

export type SentenceDependencyOut = Schema.Schema.Type<typeof SentenceDependencyOutSchema>

export const SentenceDependenciesOutSchema = Schema.Struct({
  sentence_dependencies: Schema.Array(SentenceDependencyOutSchema),
})

export type SentenceDependenciesOut = Schema.Schema.Type<typeof SentenceDependenciesOutSchema>

export const UserRequestInSchema = Schema.Struct({ text: Schema.String })

export type UserRequestIn = Schema.Schema.Type<typeof UserRequestInSchema>

export const VersionOutSchema = Schema.Struct({ spacy: Schema.String })

export type VersionOut = Schema.Schema.Type<typeof VersionOutSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getV1EnCoreWebSmIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postV1EnCoreWebSmDependenciesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserRequestInSchema),
  response: Schema.toStandardSchemaV1(DependenciesOutSchema),
})

export const postV1EnCoreWebSmEntitiesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserRequestInSchema),
  response: Schema.toStandardSchemaV1(EntitiesOutSchema),
})

export const postV1EnCoreWebSmSentenceDependenciesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserRequestInSchema),
  response: Schema.toStandardSchemaV1(SentenceDependenciesOutSchema),
})

export const getV1EnCoreWebSmVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VersionOutSchema),
})
