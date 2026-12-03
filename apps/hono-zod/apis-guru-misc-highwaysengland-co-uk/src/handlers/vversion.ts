import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const vversionHandler = new Hono()
  .get('/v:version/areas', sValidator('param', z.object({ version: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v:version/areas/:area_Ids',
    sValidator('param', z.object({ area_Ids: z.string(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/quality/daily',
    sValidator('param', z.object({ version: z.string() })),
    sValidator(
      'query',
      z.object({ siteId: z.string(), start_date: z.string(), end_date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/quality/overall',
    sValidator('param', z.object({ version: z.string() })),
    sValidator(
      'query',
      z.object({ sites: z.string(), start_date: z.string(), end_date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/reports/:report_type',
    sValidator('param', z.object({ report_type: z.string(), version: z.string() })),
    sValidator(
      'query',
      z.object({
        sites: z.string(),
        start_date: z.string(),
        end_date: z.string(),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        page_size: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportSubTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/reports/:start_date/to/:end_date/:report_type',
    sValidator(
      'param',
      z.object({
        report_type: z.string(),
        start_date: z.string(),
        end_date: z.string(),
        version: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        sites: z.string(),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        page_size: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reportSubTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v:version/sites', sValidator('param', z.object({ version: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v:version/sites/:site_Ids',
    sValidator('param', z.object({ site_Ids: z.string(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v:version/sitetypes', sValidator('param', z.object({ version: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v:version/sitetypes/:siteType_Id/sites',
    sValidator(
      'param',
      z.object({
        siteType_Id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        version: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
