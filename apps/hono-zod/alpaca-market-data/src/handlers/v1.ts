import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DataQualitySchema, RegionSchema, SortSchema } from '../components'

export const v1Handler = new Hono().get(
  '/v1/corporate-actions',
  sValidator(
    'query',
    z.object({
      symbols: z.string().exactOptional(),
      cusips: z.string().exactOptional(),
      types: z.string().exactOptional(),
      region: RegionSchema.exactOptional(),
      start: z.iso.date().exactOptional(),
      end: z.iso.date().exactOptional(),
      ids: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      data_quality: DataQualitySchema.exactOptional(),
      page_token: z.string().exactOptional(),
      sort: z.intersection(SortSchema, z.string()).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
