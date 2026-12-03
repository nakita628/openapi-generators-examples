import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const handpickedHandler = new Hono().get(
  '/handpicked/:slug',
  describeRoute({
    description: 'Get results from a handpicked collection',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'Get results from a handpicked collection',
    tags: ['handpicked'],
  }),
  validator('param', z.object({ slug: z.string() })),
  validator(
    'query',
    z.object({
      query: z.string().exactOptional(),
      auction_price_max: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      category: z.string().exactOptional(),
      product_type: z.string().exactOptional(),
      conditions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      decade: z.string().exactOptional(),
      finish: z.string().exactOptional(),
      handmade: z.stringbool().exactOptional(),
      item_city: z.string().exactOptional(),
      item_country: z.string().exactOptional(),
      item_region: z.string().exactOptional(),
      item_state: z.string().exactOptional(),
      make: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      model: z.string().exactOptional(),
      must_not: z.string().exactOptional(),
      price_max: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      price_min: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      currency: z.string().exactOptional(),
      year_max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      year_min: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      accepts_gift_cards: z.stringbool().exactOptional(),
      preferred_seller: z.stringbool().exactOptional(),
      shop: z.string().exactOptional(),
      shop_id: z.string().exactOptional(),
      listing_type: z.string().exactOptional(),
      ships_to: z.string().exactOptional(),
      exclude_auctions: z.stringbool().exactOptional(),
      accepts_payment_plans: z.stringbool().exactOptional(),
      watchers_count_min: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      not_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      local_pickup: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(24)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
