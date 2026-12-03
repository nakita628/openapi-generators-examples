import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const reportHandler = new Hono()
  .get(
    '/report/country/all',
    sValidator(
      'query',
      v.object({
        date: v.string(),
        'date-format': v.optional(
          v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
          'YYYY-MM-DD',
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/code',
    sValidator(
      'query',
      v.object({
        code: v.string(),
        date: v.string(),
        'date-format': v.optional(
          v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
          'YYYY-MM-DD',
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/name',
    sValidator(
      'query',
      v.object({
        name: v.string(),
        date: v.string(),
        'date-format': v.optional(
          v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
          'YYYY-MM-DD',
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/totals',
    sValidator(
      'query',
      v.object({
        date: v.optional(v.string()),
        'date-format': v.optional(
          v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
          'YYYY-MM-DD',
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
