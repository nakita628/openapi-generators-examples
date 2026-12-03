import * as z from 'zod'

export const BookSchema = z
  .object({
    id: z
      .string()
      .meta({ examples: ['afd6'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['The Shadow Out of Time'] })
      .exactOptional(),
    year: z
      .string()
      .meta({ examples: ['1934'] })
      .exactOptional(),
  })
  .meta({ ref: 'book' })

export type Book = z.infer<typeof BookSchema>

export const SentenceSchema = z
  .object({
    book: BookSchema.exactOptional(),
    id: z
      .string()
      .meta({ examples: ['d75b3350'] })
      .exactOptional(),
    sentence: z
      .string()
      .meta({
        examples: [
          'Around the first week in July I developed an unaccountable set of mixed emotions about that general northeasterly region.',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'sentence' })

export type Sentence = z.infer<typeof SentenceSchema>
