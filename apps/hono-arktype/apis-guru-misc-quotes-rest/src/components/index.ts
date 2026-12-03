import { type } from 'arktype'

export const NewQuoteSchema = type({
  'author?': type('string').describe('Author name of quote.'),
  quote: type('string').describe('The Quote.'),
  'tags?': type('string[]').describe('Array of tags/categories.'),
})

export type NewQuote = typeof NewQuoteSchema.infer

export const QuoteSchema = type(NewQuoteSchema).and(
  type({
    id: type('string').describe(
      'Unique identifier representing a specific quote in theysaidso.com.',
    ),
    'image?': type('string').describe(
      'Image URL that can be used for background to display this quote.',
    ),
    'length?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Length of the quote string.',
    ),
  }),
)

export type Quote = typeof QuoteSchema.infer

export const QODSchema = type(QuoteSchema).and(
  type({ date: type('string').describe('Date this quote of the day belongs to') }),
)

export type QOD = typeof QODSchema.infer

export const QuoteResponseSchema = type({
  'contents?': type({ 'quotes?': type(QuoteSchema).array().describe('List of quotes') }),
  'success?': type('string').describe('Metadata about this successful call'),
})

export type QuoteResponse = typeof QuoteResponseSchema.infer

export const XTheySaidSoApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-TheySaidSo-Api-Secret',
  type: 'apiKey',
}
