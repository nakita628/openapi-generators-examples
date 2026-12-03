import * as v from 'valibot'

export const BookSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['afd6'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['The Shadow Out of Time'] })),
      year: v.pipe(v.string(), v.metadata({ examples: ['1934'] })),
    }),
  ),
  v.metadata({ ref: 'book' }),
)

export type Book = v.InferOutput<typeof BookSchema>

export const SentenceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'sentence' }),
)

export type Sentence = v.InferOutput<typeof SentenceSchema>
