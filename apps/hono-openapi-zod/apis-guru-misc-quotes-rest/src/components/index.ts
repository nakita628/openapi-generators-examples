import * as z from 'zod'

export const NewQuoteSchema = z
  .object({
    author: z.string().meta({ description: 'Author name of quote.' }).exactOptional(),
    quote: z.string().meta({ description: 'The Quote.' }),
    tags: z.array(z.string()).meta({ description: 'Array of tags/categories.' }).exactOptional(),
  })
  .meta({ ref: 'NewQuote' })

export type NewQuote = z.infer<typeof NewQuoteSchema>

export const QuoteSchema = z
  .intersection(
    NewQuoteSchema,
    z.object({
      id: z
        .string()
        .meta({
          description: 'Unique identifier representing a specific quote in theysaidso.com.',
        }),
      image: z
        .string()
        .meta({ description: 'Image URL that can be used for background to display this quote.' })
        .exactOptional(),
      length: z.int32().meta({ description: 'Length of the quote string.' }).exactOptional(),
    }),
  )
  .meta({ ref: 'Quote' })

export type Quote = z.infer<typeof QuoteSchema>

export const QODSchema = z
  .intersection(
    QuoteSchema,
    z.object({ date: z.string().meta({ description: 'Date this quote of the day belongs to' }) }),
  )
  .meta({ ref: 'QOD' })

export type QOD = z.infer<typeof QODSchema>

export const QuoteResponseSchema = z
  .object({
    contents: z
      .object({
        quotes: z.array(QuoteSchema).meta({ description: 'List of quotes' }).exactOptional(),
      })
      .exactOptional(),
    success: z
      .string()
      .meta({ description: 'Metadata about this successful call' })
      .exactOptional(),
  })
  .meta({ ref: 'QuoteResponse' })

export type QuoteResponse = z.infer<typeof QuoteResponseSchema>

export const XTheySaidSoApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-TheySaidSo-Api-Secret',
  type: 'apiKey',
}
