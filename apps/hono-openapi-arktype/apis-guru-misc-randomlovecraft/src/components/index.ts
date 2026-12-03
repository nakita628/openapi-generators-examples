import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const BookSchema = type({ 'id?': 'string', 'name?': 'string', 'year?': 'string' }).configure(
  { ref: 'book' },
)

export type Book = typeof BookSchema.infer

export const SentenceSchema = type({
  'book?': BookSchema,
  'id?': 'string',
  'sentence?': 'string',
}).configure({ ref: 'sentence' })

export type Sentence = typeof SentenceSchema.infer
