import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getApiV1DonationsCarbonCalculateHandler = defineHandler({
  query: z.object({
    origin_address: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    destination_address: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    distance_mi: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    weight_lb: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    transportation_method: z.enum(['air', 'truck', 'rail', 'sea']).exactOptional(),
  }),
})

export const getApiV1DonationsCarbonStatsHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
})

export const postApiV1DonationsCreateHandler = defineHandler({
  query: z.object({
    amount: z.string(),
    nonprofit_id: z.string(),
    funding_source: z.enum(['merchant', 'customer']),
    zip_code: z.string().exactOptional(),
  }),
})

export const getApiV1DonationsCryptoCalculateHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    currency: z.enum(['eth', 'btc']),
  }),
})

export const getApiV1DonationsIndexHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
})

export const getApiV1DonationsShowHandler = defineHandler({ query: z.object({ id: z.string() }) })

export const getApiV1NonprofitsListHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
})

export const getApiV1NonprofitsShowHandler = defineHandler({ query: z.object({ id: z.string() }) })
