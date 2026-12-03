import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DocumentCreateSchema, DocumentUpdateSchema, LabelMappingSchema } from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents/templates',
    sValidator(
      'query',
      z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/templates',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', DocumentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/templates/:templateID',
    sValidator('param', z.object({ templateID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/documents/templates/:templateID',
    sValidator('param', z.object({ templateID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', DocumentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/templates/:templateID',
    sValidator('param', z.object({ templateID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/templates/:templateID/labels',
    sValidator('param', z.object({ templateID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/templates/:templateID/labels',
    sValidator('param', z.object({ templateID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/templates/:templateID/labels/:labelID',
    sValidator('param', z.object({ templateID: z.string(), labelID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
