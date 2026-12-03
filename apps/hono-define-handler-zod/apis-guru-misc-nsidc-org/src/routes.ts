import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getFacetsHandler = defineHandler({
  query: z.object({
    searchTerms: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    spatial: z.string().default('-180.0,-90.0,180.0,90.0').exactOptional(),
    sortKeys: z
      .enum([
        'score,,desc',
        'spatial_area,,asc',
        'spatial_area,,desc',
        'temporal_duration,,asc',
        'temporal_duration,,desc',
        'updated,,desc',
      ])
      .default('score,,desc')
      .exactOptional(),
    startDate: z.iso.date().exactOptional(),
    endDate: z.iso.date().exactOptional(),
    facetFilters: z.string().exactOptional(),
    source: z.enum(['NSIDC', 'ADE']).default('NSIDC').exactOptional(),
  }),
})

export const getOpenSearchHandler = defineHandler({
  query: z.object({
    searchTerms: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    spatial: z.string().default('-180.0,-90.0,180.0,90.0').exactOptional(),
    sortKeys: z
      .enum([
        'score,,desc',
        'spatial_area,,asc',
        'spatial_area,,desc',
        'temporal_duration,,asc',
        'temporal_duration,,desc',
        'updated,,desc',
      ])
      .default('score,,desc')
      .exactOptional(),
    startDate: z.iso.date().exactOptional(),
    endDate: z.iso.date().exactOptional(),
    facetFilters: z.string().exactOptional(),
    source: z.enum(['NSIDC', 'ADE']).default('NSIDC').exactOptional(),
  }),
})

export const getOpenSearchDescriptionHandler = defineHandler({})

export const getSuggestHandler = defineHandler({
  query: z.object({ q: z.string(), source: z.enum(['NSIDC', 'ADE']).default('NSIDC') }),
  response: z.string(),
})
