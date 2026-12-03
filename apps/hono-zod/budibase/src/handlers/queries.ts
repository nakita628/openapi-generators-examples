import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ExecuteQuerySchema, NameSearchSchema } from '../components'

export const queriesHandler = new Hono()
  .post(
    '/queries/:queryId',
    sValidator('param', z.object({ queryId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', ExecuteQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/search',
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
