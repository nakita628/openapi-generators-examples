import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BookSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['afd6'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['The Shadow Out of Time'] })),
    year: v.pipe(v.string(), v.metadata({ examples: ['1934'] })),
  }),
)

export type Book = v.InferOutput<typeof BookSchema>

export const SentenceSchema = v.partial(
  v.object({
    book: BookSchema,
    id: v.pipe(v.string(), v.metadata({ examples: ['d75b3350'] })),
    sentence: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Around the first week in July I developed an unaccountable set of mixed emotions about that general northeasterly region.',
        ],
      }),
    ),
  }),
)

export type Sentence = v.InferOutput<typeof SentenceSchema>

export const getBooksHandler = defineHandler({
  response: v.partial(v.object({ data: v.array(BookSchema) })),
})

export const getBooksIdSentencesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: v.partial(v.object({ data: v.array(SentenceSchema) })),
})

export const getSentencesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: v.partial(v.object({ data: v.array(SentenceSchema) })),
})

export const getSentencesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.partial(v.object({ data: SentenceSchema })),
})
