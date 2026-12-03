import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adReportMetadataHandler = new Hono()
  .get('/ad_report_metadata', (c) => { throw new Error('Not implemented') })
  .get(
    '/ad_report_metadata/:report_type',
    sValidator('param', v.object({ report_type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
