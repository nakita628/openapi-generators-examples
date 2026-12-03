import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getApiV1DonationsCarbonCalculateHandler = defineHandler({
  query: v.object({
    origin_address: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    destination_address: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    distance_mi: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    weight_lb: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    transportation_method: v.optional(v.picklist(['air', 'truck', 'rail', 'sea'])),
  }),
})

export const getApiV1DonationsCarbonStatsHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
})

export const postApiV1DonationsCreateHandler = defineHandler({
  query: v.object({
    amount: v.string(),
    nonprofit_id: v.string(),
    funding_source: v.picklist(['merchant', 'customer']),
    zip_code: v.optional(v.string()),
  }),
})

export const getApiV1DonationsCryptoCalculateHandler = defineHandler({
  query: v.object({
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    currency: v.picklist(['eth', 'btc']),
  }),
})

export const getApiV1DonationsIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
})

export const getApiV1DonationsShowHandler = defineHandler({ query: v.object({ id: v.string() }) })

export const getApiV1NonprofitsListHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
})

export const getApiV1NonprofitsShowHandler = defineHandler({ query: v.object({ id: v.string() }) })
