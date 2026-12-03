import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
  .post('/templates/add', sValidator('json', TemplatesAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/info', sValidator('json', TemplatesInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/update', sValidator('json', TemplatesUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/publish', sValidator('json', TemplatesPublishRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/delete', sValidator('json', TemplatesDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/list', sValidator('json', TemplatesListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/time-series', sValidator('json', TemplatesTimeSeriesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/render', sValidator('json', TemplatesRenderRequestSchema), (c) => { throw new Error('Not implemented') })
