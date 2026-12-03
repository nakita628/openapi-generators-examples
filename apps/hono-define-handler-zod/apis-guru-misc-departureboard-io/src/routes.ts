import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetArrivalsAndDeparturesByCRSCRSHandler = defineHandler({
  param: z.object({ CRS: z.string().length(3) }),
  query: z.object({
    apiKey: z.string(),
    numServices: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    timeOffset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-239).max(119),
      )
      .default(0)
      .exactOptional(),
    timeWindow: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(120)
      .exactOptional(),
    serviceDetails: z.stringbool().default(true).exactOptional(),
    filterStation: z.string().exactOptional(),
    filterType: z.string().exactOptional(),
  }),
})

export const getGetArrivalsByCRSCRSHandler = defineHandler({
  param: z.object({ CRS: z.string().length(3) }),
  query: z.object({
    apiKey: z.string(),
    numServices: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    timeOffset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-239).max(119),
      )
      .default(0)
      .exactOptional(),
    timeWindow: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(120)
      .exactOptional(),
    serviceDetails: z.stringbool().default(true).exactOptional(),
    filterStation: z.string().exactOptional(),
  }),
})

export const getGetDeparturesByCRSCRSHandler = defineHandler({
  param: z.object({ CRS: z.string().length(3) }),
  query: z.object({
    apiKey: z.string(),
    numServices: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    timeOffset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-239).max(119),
      )
      .default(0)
      .exactOptional(),
    timeWindow: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(120)
      .exactOptional(),
    serviceDetails: z.stringbool().default(true).exactOptional(),
    filterStation: z.string().exactOptional(),
  }),
})

export const getGetFastestDeparturesByCRSCRSHandler = defineHandler({
  param: z.object({ CRS: z.string().length(3) }),
  query: z.object({
    apiKey: z.string(),
    filterList: z.string(),
    timeOffset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-239).max(119),
      )
      .default(0)
      .exactOptional(),
    timeWindow: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(120)
      .exactOptional(),
    serviceDetails: z.stringbool().default(true).exactOptional(),
  }),
})

export const getGetNextDeparturesByCRSCRSHandler = defineHandler({
  param: z.object({ CRS: z.string().length(3) }),
  query: z.object({
    apiKey: z.string(),
    filterList: z.string(),
    timeOffset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-239).max(119),
      )
      .default(0)
      .exactOptional(),
    timeWindow: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(120)
      .exactOptional(),
    serviceDetails: z.stringbool().default(true).exactOptional(),
  }),
})

export const getGetServiceDetailsByIDServiceIDHandler = defineHandler({
  param: z.object({ serviceID: z.string() }),
  query: z.object({ apiKey: z.string() }),
})
