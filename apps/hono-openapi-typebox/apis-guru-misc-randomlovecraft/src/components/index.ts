import { Type, type Static } from 'typebox'

export const BookSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['afd6'] })),
    name: Type.Optional(Type.String({ examples: ['The Shadow Out of Time'] })),
    year: Type.Optional(Type.String({ examples: ['1934'] })),
  },
  { ref: 'book' },
)

export type Book = Static<typeof BookSchema>

export const SentenceSchema = Type.Object(
  {
    book: Type.Optional(BookSchema),
    id: Type.Optional(Type.String({ examples: ['d75b3350'] })),
    sentence: Type.Optional(
      Type.String({
        examples: [
          'Around the first week in July I developed an unaccountable set of mixed emotions about that general northeasterly region.',
        ],
      }),
    ),
  },
  { ref: 'sentence' },
)

export type Sentence = Static<typeof SentenceSchema>
