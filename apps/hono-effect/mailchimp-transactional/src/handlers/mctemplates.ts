import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  MctemplatesInfoRequestSchema,
  MctemplatesListRequestSchema,
  MctemplatesRenderRequestSchema,
  MctemplatesTimeSeriesRequestSchema,
} from '../components'

export const mctemplatesHandler = new Hono()
  .post(
    '/mctemplates/info',
    sValidator('json', Schema.toStandardSchemaV1(MctemplatesInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mctemplates/list',
    sValidator('json', Schema.toStandardSchemaV1(MctemplatesListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mctemplates/render',
    sValidator('json', Schema.toStandardSchemaV1(MctemplatesRenderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mctemplates/time-series',
    sValidator('json', Schema.toStandardSchemaV1(MctemplatesTimeSeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
