import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  TagsAllTimeSeriesRequestSchema,
  TagsDeleteRequestSchema,
  TagsInfoRequestSchema,
  TagsListRequestSchema,
  TagsTimeSeriesRequestSchema,
} from '../components'

export const tagsHandler = new Hono()
  .post(
    '/tags/list',
    sValidator('json', Schema.toStandardSchemaV1(TagsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/delete',
    sValidator('json', Schema.toStandardSchemaV1(TagsDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/info',
    sValidator('json', Schema.toStandardSchemaV1(TagsInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/time-series',
    sValidator('json', Schema.toStandardSchemaV1(TagsTimeSeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/all-time-series',
    sValidator('json', Schema.toStandardSchemaV1(TagsAllTimeSeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
