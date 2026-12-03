import { Schema } from 'effect'

export const ArcSchema = Schema.Struct({
  dir: Schema.String,
  end: Schema.Number.check(Schema.isInt()),
  label: Schema.String,
  start: Schema.Number.check(Schema.isInt()),
  text: Schema.String,
}).annotate({ identifier: 'Arc' })

export type Arc = Schema.Schema.Type<typeof ArcSchema>

export const WordSchema = Schema.Struct({ tag: Schema.String, text: Schema.String }).annotate({
  identifier: 'Word',
})

export type Word = Schema.Schema.Type<typeof WordSchema>

export const DependenciesOutSchema = Schema.Struct({
  arcs: Schema.Array(ArcSchema),
  words: Schema.Array(WordSchema),
}).annotate({ identifier: 'DependenciesOut' })

export type DependenciesOut = Schema.Schema.Type<typeof DependenciesOutSchema>

export const EntityOutSchema = Schema.Struct({
  end: Schema.Number.check(Schema.isInt()),
  start: Schema.Number.check(Schema.isInt()),
  text: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'EntityOut' })

export type EntityOut = Schema.Schema.Type<typeof EntityOutSchema>

export const EntitiesOutSchema = Schema.Struct({
  entities: Schema.Array(EntityOutSchema),
}).annotate({ identifier: 'EntitiesOut' })

export type EntitiesOut = Schema.Schema.Type<typeof EntitiesOutSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
}).annotate({ identifier: 'HTTPValidationError' })

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const SentenceDependencyOutSchema = Schema.Struct({
  dependencies: DependenciesOutSchema,
  sentence: Schema.String,
}).annotate({ identifier: 'SentenceDependencyOut' })

export type SentenceDependencyOut = Schema.Schema.Type<typeof SentenceDependencyOutSchema>

export const SentenceDependenciesOutSchema = Schema.Struct({
  sentence_dependencies: Schema.Array(SentenceDependencyOutSchema),
}).annotate({ identifier: 'SentenceDependenciesOut' })

export type SentenceDependenciesOut = Schema.Schema.Type<typeof SentenceDependenciesOutSchema>

export const UserRequestInSchema = Schema.Struct({ text: Schema.String }).annotate({
  identifier: 'UserRequestIn',
})

export type UserRequestIn = Schema.Schema.Type<typeof UserRequestInSchema>

export const VersionOutSchema = Schema.Struct({ spacy: Schema.String }).annotate({
  identifier: 'VersionOut',
})

export type VersionOut = Schema.Schema.Type<typeof VersionOutSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
