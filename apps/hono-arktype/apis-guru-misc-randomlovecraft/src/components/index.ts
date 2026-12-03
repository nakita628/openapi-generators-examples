import { type } from 'arktype'

export const BookSchema = type({ 'id?': 'string', 'name?': 'string', 'year?': 'string' })

export type Book = typeof BookSchema.infer

export const SentenceSchema = type({ 'book?': BookSchema, 'id?': 'string', 'sentence?': 'string' })

export type Sentence = typeof SentenceSchema.infer
