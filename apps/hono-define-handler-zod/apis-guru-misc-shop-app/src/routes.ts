import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SearchResponseSchema = z.object({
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

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const getOpenaiDetailsHandler = defineHandler({
  query: z.object({ ids: z.string() }),
  response: SearchResponseSchema,
})

export const getOpenaiSearchHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    price_min: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    price_max: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    similar_to_id: z.string().exactOptional(),
    num_results: z.string().exactOptional(),
  }),
  response: SearchResponseSchema,
})
