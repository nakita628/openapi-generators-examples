import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const trafficReportHandler = new Hono().get(
  '/traffic_report',
  tbValidator(
    'query',
    Type.Object({
      dimension: Type.Optional(Type.String()),
      filter: Type.Optional(Type.String()),
      metric: Type.Optional(Type.String()),
      sort: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
