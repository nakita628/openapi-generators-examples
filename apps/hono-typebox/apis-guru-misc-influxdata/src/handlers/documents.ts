import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DocumentCreateSchema, DocumentUpdateSchema, LabelMappingSchema } from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents/templates',
    tbValidator(
      'query',
      Type.Object({ org: Type.Optional(Type.String()), orgID: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/templates',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', DocumentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/templates/:templateID',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/documents/templates/:templateID',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', DocumentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/templates/:templateID',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/templates/:templateID/labels',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/templates/:templateID/labels',
    tbValidator('param', Type.Object({ templateID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/templates/:templateID/labels/:labelID',
    tbValidator('param', Type.Object({ templateID: Type.String(), labelID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
