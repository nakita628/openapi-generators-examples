import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adReportHandler = new Hono().get(
  '/ad_report/:report_id',
  tbValidator('param', Type.Object({ report_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
