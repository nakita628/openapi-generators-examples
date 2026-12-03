import * as z from 'zod'

export const ArcSchema = z
  .object({ dir: z.string(), end: z.int(), label: z.string(), start: z.int(), text: z.string() })
  .meta({ ref: 'Arc' })

export type Arc = z.infer<typeof ArcSchema>

export const WordSchema = z.object({ tag: z.string(), text: z.string() }).meta({ ref: 'Word' })

export type Word = z.infer<typeof WordSchema>

export const DependenciesOutSchema = z
  .object({ arcs: z.array(ArcSchema), words: z.array(WordSchema) })
  .meta({ ref: 'DependenciesOut' })

export type DependenciesOut = z.infer<typeof DependenciesOutSchema>

export const EntityOutSchema = z
  .object({ end: z.int(), start: z.int(), text: z.string(), type: z.string() })
  .meta({ ref: 'EntityOut' })

export type EntityOut = z.infer<typeof EntityOutSchema>

export const EntitiesOutSchema = z
  .object({ entities: z.array(EntityOutSchema) })
  .meta({ ref: 'EntitiesOut' })

export type EntitiesOut = z.infer<typeof EntitiesOutSchema>

export const ValidationErrorSchema = z
  .object({ loc: z.array(z.string()), msg: z.string(), type: z.string() })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z
  .object({ detail: z.array(ValidationErrorSchema).exactOptional() })
  .meta({ ref: 'HTTPValidationError' })

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const SentenceDependencyOutSchema = z
  .object({ dependencies: DependenciesOutSchema, sentence: z.string() })
  .meta({ ref: 'SentenceDependencyOut' })

export type SentenceDependencyOut = z.infer<typeof SentenceDependencyOutSchema>

export const SentenceDependenciesOutSchema = z
  .object({ sentence_dependencies: z.array(SentenceDependencyOutSchema) })
  .meta({ ref: 'SentenceDependenciesOut' })

export type SentenceDependenciesOut = z.infer<typeof SentenceDependenciesOutSchema>

export const UserRequestInSchema = z.object({ text: z.string() }).meta({ ref: 'UserRequestIn' })

export type UserRequestIn = z.infer<typeof UserRequestInSchema>

export const VersionOutSchema = z.object({ spacy: z.string() }).meta({ ref: 'VersionOut' })

export type VersionOut = z.infer<typeof VersionOutSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
