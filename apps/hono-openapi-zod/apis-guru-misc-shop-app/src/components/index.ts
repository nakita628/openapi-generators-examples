import * as z from 'zod'

export const SearchResponseSchema = z
  .object({
    results: z
      .array(
        z
          .object({
            currency_code: z
              .string()
              .meta({ description: 'The currency that the price is in' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the product' })
              .exactOptional(),
            price: z.number().meta({ description: 'The price of the product' }).exactOptional(),
            title: z.string().meta({ description: 'The title of the product' }).exactOptional(),
            url: z
              .string()
              .meta({ description: 'The url of the product page for this product' })
              .exactOptional(),
          })
          .meta({ description: 'The list of products matching the search' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'searchResponse' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>
