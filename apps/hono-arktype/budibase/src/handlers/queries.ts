import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExecuteQuerySchema, NameSearchSchema } from '../components'

export const queriesHandler = new Hono()
  .post(
    '/queries/:queryId',
    sValidator('param', type({ queryId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', ExecuteQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/search',
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
