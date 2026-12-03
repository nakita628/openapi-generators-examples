import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BookSchema = z.object({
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

export type Book = z.infer<typeof BookSchema>

export const SentenceSchema = z.object({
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

export type Sentence = z.infer<typeof SentenceSchema>

export const getBooksHandler = defineHandler({
  response: z.object({ data: z.array(BookSchema).exactOptional() }),
})

export const getBooksIdSentencesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({ data: z.array(SentenceSchema).exactOptional() }),
})

export const getSentencesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(1)
      .exactOptional(),
  }),
  response: z.object({ data: z.array(SentenceSchema).exactOptional() }),
})

export const getSentencesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({ data: SentenceSchema.exactOptional() }),
})
