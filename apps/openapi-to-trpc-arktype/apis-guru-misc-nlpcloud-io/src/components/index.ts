import { type } from 'arktype'

export const ArcSchema = type({
  dir: 'string',
  end: 'number.integer',
  label: 'string',
  start: 'number.integer',
  text: 'string',
})

export type ArcSchema = typeof ArcSchema.infer

export const WordSchema = type({ tag: 'string', text: 'string' })

export type WordSchema = typeof WordSchema.infer

export const DependenciesOutSchema = type({
  arcs: type(ArcSchema).array(),
  words: type(WordSchema).array(),
})

export type DependenciesOutSchema = typeof DependenciesOutSchema.infer

export const EntityOutSchema = type({
  end: 'number.integer',
  start: 'number.integer',
  text: 'string',
  type: 'string',
})

export type EntityOutSchema = typeof EntityOutSchema.infer

export const EntitiesOutSchema = type({ entities: type(EntityOutSchema).array() })

export type EntitiesOutSchema = typeof EntitiesOutSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationErrorSchema = typeof HTTPValidationErrorSchema.infer

export const SentenceDependencyOutSchema = type({
  dependencies: DependenciesOutSchema,
  sentence: 'string',
})

export type SentenceDependencyOutSchema = typeof SentenceDependencyOutSchema.infer

export const SentenceDependenciesOutSchema = type({
  sentence_dependencies: type(SentenceDependencyOutSchema).array(),
})

export type SentenceDependenciesOutSchema = typeof SentenceDependenciesOutSchema.infer

export const UserRequestInSchema = type({ text: 'string' })

export type UserRequestInSchema = typeof UserRequestInSchema.infer

export const VersionOutSchema = type({ spacy: 'string' })

export type VersionOutSchema = typeof VersionOutSchema.infer
