import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LabelCreateRequestSchema, LabelUpdateSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels',
    tbValidator('query', Type.Object({ orgID: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/labels', tbValidator('json', LabelCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/labels/:labelID',
    tbValidator('param', Type.Object({ labelID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:labelID',
    tbValidator('param', Type.Object({ labelID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/labels/:labelID',
    tbValidator('param', Type.Object({ labelID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', LabelUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
