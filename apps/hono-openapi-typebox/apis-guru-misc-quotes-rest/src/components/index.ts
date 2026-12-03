import { Type, type Static } from 'typebox'

export const NewQuoteSchema = Type.Object(
  {
    author: Type.Optional(Type.String({ description: 'Author name of quote.' })),
    quote: Type.String({ description: 'The Quote.' }),
    tags: Type.Optional(Type.Array(Type.String(), { description: 'Array of tags/categories.' })),
  },
  { ref: 'NewQuote' },
)

export type NewQuote = Static<typeof NewQuoteSchema>

export const QuoteSchema = Type.Intersect(
  [
    NewQuoteSchema,
    Type.Object({
      id: Type.String({
        description: 'Unique identifier representing a specific quote in theysaidso.com.',
      }),
      image: Type.Optional(
        Type.String({
          description: 'Image URL that can be used for background to display this quote.',
        }),
      ),
      length: Type.Optional(Type.Integer({ description: 'Length of the quote string.' })),
    }),
  ],
  { ref: 'Quote' },
)

export type Quote = Static<typeof QuoteSchema>

export const QODSchema = Type.Intersect(
  [
    QuoteSchema,
    Type.Object({ date: Type.String({ description: 'Date this quote of the day belongs to' }) }),
  ],
  { ref: 'QOD' },
)

export type QOD = Static<typeof QODSchema>

export const QuoteResponseSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.Object({
        quotes: Type.Optional(Type.Array(QuoteSchema, { description: 'List of quotes' })),
      }),
    ),
    success: Type.Optional(Type.String({ description: 'Metadata about this successful call' })),
  },
  { ref: 'QuoteResponse' },
)

export type QuoteResponse = Static<typeof QuoteResponseSchema>

export const XTheySaidSoApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-TheySaidSo-Api-Secret',
  type: 'apiKey',
}
