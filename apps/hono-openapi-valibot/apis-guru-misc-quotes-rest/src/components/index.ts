import * as v from 'valibot'

export const NewQuoteSchema = v.pipe(
  v.object({
    author: v.optional(v.pipe(v.string(), v.description('Author name of quote.'))),
    quote: v.pipe(v.string(), v.description('The Quote.')),
    tags: v.optional(v.pipe(v.array(v.string()), v.description('Array of tags/categories.'))),
  }),
  v.metadata({ ref: 'NewQuote' }),
)

export type NewQuote = v.InferOutput<typeof NewQuoteSchema>

export const QuoteSchema = v.pipe(
  v.intersect([
    NewQuoteSchema,
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier representing a specific quote in theysaidso.com.'),
      ),
      image: v.optional(
        v.pipe(
          v.string(),
          v.description('Image URL that can be used for background to display this quote.'),
        ),
      ),
      length: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Length of the quote string.'),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'Quote' }),
)

export type Quote = v.InferOutput<typeof QuoteSchema>

export const QODSchema = v.pipe(
  v.intersect([
    QuoteSchema,
    v.object({ date: v.pipe(v.string(), v.description('Date this quote of the day belongs to')) }),
  ]),
  v.metadata({ ref: 'QOD' }),
)

export type QOD = v.InferOutput<typeof QODSchema>

export const QuoteResponseSchema = v.pipe(
  v.partial(
    v.object({
      contents: v.partial(
        v.object({ quotes: v.pipe(v.array(QuoteSchema), v.description('List of quotes')) }),
      ),
      success: v.pipe(v.string(), v.description('Metadata about this successful call')),
    }),
  ),
  v.metadata({ ref: 'QuoteResponse' }),
)

export type QuoteResponse = v.InferOutput<typeof QuoteResponseSchema>

export const XTheySaidSoApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-TheySaidSo-Api-Secret',
  type: 'apiKey',
}
