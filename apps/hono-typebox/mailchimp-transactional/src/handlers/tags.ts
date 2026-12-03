import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  TagsAllTimeSeriesRequestSchema,
  TagsDeleteRequestSchema,
  TagsInfoRequestSchema,
  TagsListRequestSchema,
  TagsTimeSeriesRequestSchema,
} from '../components'

export const tagsHandler = new Hono()
  .post('/tags/list', tbValidator('json', TagsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/tags/delete', tbValidator('json', TagsDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/tags/info', tbValidator('json', TagsInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/tags/time-series', tbValidator('json', TagsTimeSeriesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/tags/all-time-series', tbValidator('json', TagsAllTimeSeriesRequestSchema), (c) => { throw new Error('Not implemented') })
