import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get(
    '/v1/countries',
    sValidator(
      'query',
      v.object({
        marketId: v.string(),
        regionTypeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        regionName: v.optional(v.string()),
        sort: v.optional(v.picklist(['key', 'label']), 'key'),
        order: v.optional(v.picklist(['ascending', 'descending']), 'ascending'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/countries/:countryKey',
    sValidator('param', v.object({ countryKey: v.string() })),
    sValidator(
      'query',
      v.object({
        marketId: v.string(),
        sort: v.optional(v.picklist(['key', 'label']), 'key'),
        order: v.optional(v.picklist(['ascending', 'descending']), 'ascending'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
