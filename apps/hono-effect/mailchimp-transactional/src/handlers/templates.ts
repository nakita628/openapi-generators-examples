import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  TemplatesAddRequestSchema,
  TemplatesDeleteRequestSchema,
  TemplatesInfoRequestSchema,
  TemplatesListRequestSchema,
  TemplatesPublishRequestSchema,
  TemplatesRenderRequestSchema,
  TemplatesTimeSeriesRequestSchema,
  TemplatesUpdateRequestSchema,
} from '../components'

export const templatesHandler = new Hono()
  .post(
    '/templates/add',
    sValidator('json', Schema.toStandardSchemaV1(TemplatesAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/info',
    sValidator('json', Schema.toStandardSchemaV1(TemplatesInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/update',
    sValidator('json', Schema.toStandardSchemaV1(TemplatesUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/publish',
    sValidator('json', Schema.toStandardSchemaV1(TemplatesPublishRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/delete',
    sValidator('json', Schema.toStandardSchemaV1(TemplatesDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/list',
    sValidator('json', Schema.toStandardSchemaV1(TemplatesListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/time-series',
    sValidator('json', Schema.toStandardSchemaV1(TemplatesTimeSeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/render',
    sValidator('json', Schema.toStandardSchemaV1(TemplatesRenderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
