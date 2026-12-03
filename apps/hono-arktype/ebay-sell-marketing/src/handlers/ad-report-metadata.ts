import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adReportMetadataHandler = new Hono()
  .get('/ad_report_metadata', (c) => { throw new Error('Not implemented') })
  .get(
    '/ad_report_metadata/:report_type',
    sValidator('param', type({ report_type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
