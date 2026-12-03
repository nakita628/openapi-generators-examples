import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ArcSchema = type({
  dir: 'string',
  end: 'number.integer',
  label: 'string',
  start: 'number.integer',
  text: 'string',
}).configure({ ref: 'Arc' })

export type Arc = typeof ArcSchema.infer

export const WordSchema = type({ tag: 'string', text: 'string' }).configure({ ref: 'Word' })

export type Word = typeof WordSchema.infer

export const DependenciesOutSchema = type({
  arcs: type(ArcSchema).array(),
  words: type(WordSchema).array(),
}).configure({ ref: 'DependenciesOut' })

export type DependenciesOut = typeof DependenciesOutSchema.infer

export const EntityOutSchema = type({
  end: 'number.integer',
  start: 'number.integer',
  text: 'string',
  type: 'string',
}).configure({ ref: 'EntityOut' })

export type EntityOut = typeof EntityOutSchema.infer

export const EntitiesOutSchema = type({ entities: type(EntityOutSchema).array() }).configure({
  ref: 'EntitiesOut',
})

export type EntitiesOut = typeof EntitiesOutSchema.infer

export const ValidationErrorSchema = type({
  loc: 'string[]',
  msg: 'string',
  type: 'string',
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'HTTPValidationError' })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const SentenceDependencyOutSchema = type({
  dependencies: DependenciesOutSchema,
  sentence: 'string',
}).configure({ ref: 'SentenceDependencyOut' })

export type SentenceDependencyOut = typeof SentenceDependencyOutSchema.infer

export const SentenceDependenciesOutSchema = type({
  sentence_dependencies: type(SentenceDependencyOutSchema).array(),
}).configure({ ref: 'SentenceDependenciesOut' })

export type SentenceDependenciesOut = typeof SentenceDependenciesOutSchema.infer

export const UserRequestInSchema = type({ text: 'string' }).configure({ ref: 'UserRequestIn' })

export type UserRequestIn = typeof UserRequestInSchema.infer

export const VersionOutSchema = type({ spacy: 'string' }).configure({ ref: 'VersionOut' })

export type VersionOut = typeof VersionOutSchema.infer

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
