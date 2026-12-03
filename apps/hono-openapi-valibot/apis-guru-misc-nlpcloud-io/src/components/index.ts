import * as v from 'valibot'

export const ArcSchema = v.pipe(
  v.object({
    dir: v.string(),
    end: v.pipe(v.number(), v.integer()),
    label: v.string(),
    start: v.pipe(v.number(), v.integer()),
    text: v.string(),
  }),
  v.metadata({ ref: 'Arc' }),
)

export type Arc = v.InferOutput<typeof ArcSchema>

export const WordSchema = v.pipe(
  v.object({ tag: v.string(), text: v.string() }),
  v.metadata({ ref: 'Word' }),
)

export type Word = v.InferOutput<typeof WordSchema>

export const DependenciesOutSchema = v.pipe(
  v.object({ arcs: v.array(ArcSchema), words: v.array(WordSchema) }),
  v.metadata({ ref: 'DependenciesOut' }),
)

export type DependenciesOut = v.InferOutput<typeof DependenciesOutSchema>

export const EntityOutSchema = v.pipe(
  v.object({
    end: v.pipe(v.number(), v.integer()),
    start: v.pipe(v.number(), v.integer()),
    text: v.string(),
    type: v.string(),
  }),
  v.metadata({ ref: 'EntityOut' }),
)

export type EntityOut = v.InferOutput<typeof EntityOutSchema>

export const EntitiesOutSchema = v.pipe(
  v.object({ entities: v.array(EntityOutSchema) }),
  v.metadata({ ref: 'EntitiesOut' }),
)

export type EntitiesOut = v.InferOutput<typeof EntitiesOutSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({ loc: v.array(v.string()), msg: v.string(), type: v.string() }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const SentenceDependencyOutSchema = v.pipe(
  v.object({ dependencies: DependenciesOutSchema, sentence: v.string() }),
  v.metadata({ ref: 'SentenceDependencyOut' }),
)

export type SentenceDependencyOut = v.InferOutput<typeof SentenceDependencyOutSchema>

export const SentenceDependenciesOutSchema = v.pipe(
  v.object({ sentence_dependencies: v.array(SentenceDependencyOutSchema) }),
  v.metadata({ ref: 'SentenceDependenciesOut' }),
)

export type SentenceDependenciesOut = v.InferOutput<typeof SentenceDependenciesOutSchema>

export const UserRequestInSchema = v.pipe(
  v.object({ text: v.string() }),
  v.metadata({ ref: 'UserRequestIn' }),
)

export type UserRequestIn = v.InferOutput<typeof UserRequestInSchema>

export const VersionOutSchema = v.pipe(
  v.object({ spacy: v.string() }),
  v.metadata({ ref: 'VersionOut' }),
)

export type VersionOut = v.InferOutput<typeof VersionOutSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
