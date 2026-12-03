import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DocumentCreateSchema, DocumentUpdateSchema, LabelMappingSchema } from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents/templates',
    sValidator('query', v.partial(v.object({ org: v.string(), orgID: v.string() }))),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/templates',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', DocumentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/templates/:templateID',
    sValidator('param', v.object({ templateID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/documents/templates/:templateID',
    sValidator('param', v.object({ templateID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', DocumentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/templates/:templateID',
    sValidator('param', v.object({ templateID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/templates/:templateID/labels',
    sValidator('param', v.object({ templateID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/templates/:templateID/labels',
    sValidator('param', v.object({ templateID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/templates/:templateID/labels/:labelID',
    sValidator('param', v.object({ templateID: v.string(), labelID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
