import { t } from 'elysia'

export const NewQuoteSchema = t.Object({
  author: t.Optional(t.String({ description: 'Author name of quote.' })),
  quote: t.String({ description: 'The Quote.' }),
  tags: t.Optional(t.Array(t.String(), { description: 'Array of tags/categories.' })),
})

export const QuoteSchema = t.Intersect([
  NewQuoteSchema,
  t.Object({
    id: t.String({
      description: 'Unique identifier representing a specific quote in theysaidso.com.',
    }),
    image: t.Optional(
      t.String({ description: 'Image URL that can be used for background to display this quote.' }),
    ),
    length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Length of the quote string.',
      }),
    ),
  }),
])

export const QODSchema = t.Intersect([
  QuoteSchema,
  t.Object({ date: t.String({ description: 'Date this quote of the day belongs to' }) }),
])

export const QuoteResponseSchema = t.Object({
  contents: t.Optional(
    t.Object({ quotes: t.Optional(t.Array(QuoteSchema, { description: 'List of quotes' })) }),
  ),
  success: t.Optional(t.String({ description: 'Metadata about this successful call' })),
})
