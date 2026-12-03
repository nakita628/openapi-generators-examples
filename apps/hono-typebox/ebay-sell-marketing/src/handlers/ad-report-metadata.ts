import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adReportMetadataHandler = new Hono()
  .get('/ad_report_metadata', (c) => { throw new Error('Not implemented') })
  .get(
    '/ad_report_metadata/:report_type',
    tbValidator('param', Type.Object({ report_type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
