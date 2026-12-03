import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
  .post('/templates/add', tbValidator('json', TemplatesAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/info', tbValidator('json', TemplatesInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/update', tbValidator('json', TemplatesUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/publish', tbValidator('json', TemplatesPublishRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/delete', tbValidator('json', TemplatesDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/list', tbValidator('json', TemplatesListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/time-series', tbValidator('json', TemplatesTimeSeriesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/templates/render', tbValidator('json', TemplatesRenderRequestSchema), (c) => { throw new Error('Not implemented') })
