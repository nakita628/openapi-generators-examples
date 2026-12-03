import { Schema } from 'effect'

export const BookSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['afd6'] })),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['The Shadow Out of Time'] }),
  ),
  year: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1934'] })),
}).annotate({ identifier: 'book' })

export type Book = Schema.Schema.Type<typeof BookSchema>

export const SentenceSchema = Schema.Struct({
  book: Schema.optionalKey(BookSchema),
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['d75b3350'] })),
  sentence: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Around the first week in July I developed an unaccountable set of mixed emotions about that general northeasterly region.',
      ],
    }),
  ),
}).annotate({ identifier: 'sentence' })

export type Sentence = Schema.Schema.Type<typeof SentenceSchema>
