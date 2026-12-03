import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArcSchema = type({
  dir: 'string',
  end: 'number.integer',
  label: 'string',
  start: 'number.integer',
  text: 'string',
})

export type Arc = typeof ArcSchema.infer

export const WordSchema = type({ tag: 'string', text: 'string' })

export type Word = typeof WordSchema.infer

export const DependenciesOutSchema = type({
  arcs: type(ArcSchema).array(),
  words: type(WordSchema).array(),
})

export type DependenciesOut = typeof DependenciesOutSchema.infer

export const EntityOutSchema = type({
  end: 'number.integer',
  start: 'number.integer',
  text: 'string',
  type: 'string',
})

export type EntityOut = typeof EntityOutSchema.infer

export const EntitiesOutSchema = type({ entities: type(EntityOutSchema).array() })

export type EntitiesOut = typeof EntitiesOutSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const SentenceDependencyOutSchema = type({
  dependencies: DependenciesOutSchema,
  sentence: 'string',
})

export type SentenceDependencyOut = typeof SentenceDependencyOutSchema.infer

export const SentenceDependenciesOutSchema = type({
  sentence_dependencies: type(SentenceDependencyOutSchema).array(),
})

export type SentenceDependenciesOut = typeof SentenceDependenciesOutSchema.infer

export const UserRequestInSchema = type({ text: 'string' })

export type UserRequestIn = typeof UserRequestInSchema.infer

export const VersionOutSchema = type({ spacy: 'string' })

export type VersionOut = typeof VersionOutSchema.infer

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getV1EnCoreWebSmIndexHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const postV1EnCoreWebSmDependenciesHandler = defineHandler({
  json: { '~standard': UserRequestInSchema['~standard'] },
  response: { '~standard': DependenciesOutSchema['~standard'] },
})

export const postV1EnCoreWebSmEntitiesHandler = defineHandler({
  json: { '~standard': UserRequestInSchema['~standard'] },
  response: { '~standard': EntitiesOutSchema['~standard'] },
})

export const postV1EnCoreWebSmSentenceDependenciesHandler = defineHandler({
  json: { '~standard': UserRequestInSchema['~standard'] },
  response: { '~standard': SentenceDependenciesOutSchema['~standard'] },
})

export const getV1EnCoreWebSmVersionHandler = defineHandler({
  response: { '~standard': VersionOutSchema['~standard'] },
})
