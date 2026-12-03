import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DataQualitySchema, RegionSchema, SortSchema } from '../components'

export const v1Handler = new Hono().get(
  '/v1/corporate-actions',
  sValidator(
    'query',
    v.object({
      symbols: v.optional(v.string()),
      cusips: v.optional(v.string()),
      types: v.optional(v.string()),
      region: v.optional(RegionSchema),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      ids: v.optional(v.string()),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      data_quality: v.optional(DataQualitySchema),
      page_token: v.optional(v.string()),
      sort: v.optional(v.intersect([SortSchema, v.string()])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
