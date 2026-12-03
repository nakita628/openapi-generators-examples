import { Type, type Static } from 'typebox'

export const ArcSchema = Type.Object(
  {
    dir: Type.String(),
    end: Type.Integer(),
    label: Type.String(),
    start: Type.Integer(),
    text: Type.String(),
  },
  { ref: 'Arc' },
)

export type Arc = Static<typeof ArcSchema>

export const WordSchema = Type.Object({ tag: Type.String(), text: Type.String() }, { ref: 'Word' })

export type Word = Static<typeof WordSchema>

export const DependenciesOutSchema = Type.Object(
  { arcs: Type.Array(ArcSchema), words: Type.Array(WordSchema) },
  { ref: 'DependenciesOut' },
)

export type DependenciesOut = Static<typeof DependenciesOutSchema>

export const EntityOutSchema = Type.Object(
  { end: Type.Integer(), start: Type.Integer(), text: Type.String(), type: Type.String() },
  { ref: 'EntityOut' },
)

export type EntityOut = Static<typeof EntityOutSchema>

export const EntitiesOutSchema = Type.Object(
  { entities: Type.Array(EntityOutSchema) },
  { ref: 'EntitiesOut' },
)

export type EntitiesOut = Static<typeof EntitiesOutSchema>

export const ValidationErrorSchema = Type.Object(
  { loc: Type.Array(Type.String()), msg: Type.String(), type: Type.String() },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const SentenceDependencyOutSchema = Type.Object(
  { dependencies: DependenciesOutSchema, sentence: Type.String() },
  { ref: 'SentenceDependencyOut' },
)

export type SentenceDependencyOut = Static<typeof SentenceDependencyOutSchema>

export const SentenceDependenciesOutSchema = Type.Object(
  { sentence_dependencies: Type.Array(SentenceDependencyOutSchema) },
  { ref: 'SentenceDependenciesOut' },
)

export type SentenceDependenciesOut = Static<typeof SentenceDependenciesOutSchema>

export const UserRequestInSchema = Type.Object({ text: Type.String() }, { ref: 'UserRequestIn' })

export type UserRequestIn = Static<typeof UserRequestInSchema>

export const VersionOutSchema = Type.Object({ spacy: Type.String() }, { ref: 'VersionOut' })

export type VersionOut = Static<typeof VersionOutSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
