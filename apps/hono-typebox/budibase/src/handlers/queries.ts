import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ExecuteQuerySchema, NameSearchSchema } from '../components'

export const queriesHandler = new Hono()
  .post(
    '/queries/:queryId',
    tbValidator('param', Type.Object({ queryId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', ExecuteQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/search',
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
