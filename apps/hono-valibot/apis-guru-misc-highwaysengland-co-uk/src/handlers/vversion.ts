import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const vversionHandler = new Hono()
  .get('/v:version/areas', sValidator('param', v.object({ version: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v:version/areas/:area_Ids',
    sValidator('param', v.object({ area_Ids: v.string(), version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/quality/daily',
    sValidator('param', v.object({ version: v.string() })),
    sValidator(
      'query',
      v.object({ siteId: v.string(), start_date: v.string(), end_date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/quality/overall',
    sValidator('param', v.object({ version: v.string() })),
    sValidator(
      'query',
      v.object({ sites: v.string(), start_date: v.string(), end_date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/reports/:report_type',
    sValidator('param', v.object({ report_type: v.string(), version: v.string() })),
    sValidator(
      'query',
      v.object({
        sites: v.string(),
        start_date: v.string(),
        end_date: v.string(),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page_size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        reportSubTypeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/reports/:start_date/to/:end_date/:report_type',
    sValidator(
      'param',
      v.object({
        report_type: v.string(),
        start_date: v.string(),
        end_date: v.string(),
        version: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        sites: v.string(),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page_size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        reportSubTypeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v:version/sites', sValidator('param', v.object({ version: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v:version/sites/:site_Ids',
    sValidator('param', v.object({ site_Ids: v.string(), version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v:version/sitetypes', sValidator('param', v.object({ version: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v:version/sitetypes/:siteType_Id/sites',
    sValidator(
      'param',
      v.object({
        siteType_Id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        version: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
