import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArcSchema = v.object({
  dir: v.string(),
  end: v.pipe(v.number(), v.integer()),
  label: v.string(),
  start: v.pipe(v.number(), v.integer()),
  text: v.string(),
})

export type Arc = v.InferOutput<typeof ArcSchema>

export const WordSchema = v.object({ tag: v.string(), text: v.string() })

export type Word = v.InferOutput<typeof WordSchema>

export const DependenciesOutSchema = v.object({
  arcs: v.array(ArcSchema),
  words: v.array(WordSchema),
})

export type DependenciesOut = v.InferOutput<typeof DependenciesOutSchema>

export const EntityOutSchema = v.object({
  end: v.pipe(v.number(), v.integer()),
  start: v.pipe(v.number(), v.integer()),
  text: v.string(),
  type: v.string(),
})

export type EntityOut = v.InferOutput<typeof EntityOutSchema>

export const EntitiesOutSchema = v.object({ entities: v.array(EntityOutSchema) })

export type EntitiesOut = v.InferOutput<typeof EntitiesOutSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.string()),
  msg: v.string(),
  type: v.string(),
})

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const SentenceDependencyOutSchema = v.object({
  dependencies: DependenciesOutSchema,
  sentence: v.string(),
})

export type SentenceDependencyOut = v.InferOutput<typeof SentenceDependencyOutSchema>

export const SentenceDependenciesOutSchema = v.object({
  sentence_dependencies: v.array(SentenceDependencyOutSchema),
})

export type SentenceDependenciesOut = v.InferOutput<typeof SentenceDependenciesOutSchema>

export const UserRequestInSchema = v.object({ text: v.string() })

export type UserRequestIn = v.InferOutput<typeof UserRequestInSchema>

export const VersionOutSchema = v.object({ spacy: v.string() })

export type VersionOut = v.InferOutput<typeof VersionOutSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getV1EnCoreWebSmIndexHandler = defineHandler({ response: v.any() })

export const postV1EnCoreWebSmDependenciesHandler = defineHandler({
  json: UserRequestInSchema,
  response: DependenciesOutSchema,
})

export const postV1EnCoreWebSmEntitiesHandler = defineHandler({
  json: UserRequestInSchema,
  response: EntitiesOutSchema,
})

export const postV1EnCoreWebSmSentenceDependenciesHandler = defineHandler({
  json: UserRequestInSchema,
  response: SentenceDependenciesOutSchema,
})

export const getV1EnCoreWebSmVersionHandler = defineHandler({ response: VersionOutSchema })
