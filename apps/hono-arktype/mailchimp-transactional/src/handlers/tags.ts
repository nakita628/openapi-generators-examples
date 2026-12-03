import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  TagsAllTimeSeriesRequestSchema,
  TagsDeleteRequestSchema,
  TagsInfoRequestSchema,
  TagsListRequestSchema,
  TagsTimeSeriesRequestSchema,
} from '../components'

export const tagsHandler = new Hono()
  .post('/tags/list', sValidator('json', TagsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/tags/delete', sValidator('json', TagsDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/tags/info', sValidator('json', TagsInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/tags/time-series', sValidator('json', TagsTimeSeriesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/tags/all-time-series', sValidator('json', TagsAllTimeSeriesRequestSchema), (c) => { throw new Error('Not implemented') })
