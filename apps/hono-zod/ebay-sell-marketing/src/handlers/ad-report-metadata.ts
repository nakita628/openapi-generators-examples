import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adReportMetadataHandler = new Hono()
  .get('/ad_report_metadata', (c) => { throw new Error('Not implemented') })
  .get(
    '/ad_report_metadata/:report_type',
    sValidator('param', z.object({ report_type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
