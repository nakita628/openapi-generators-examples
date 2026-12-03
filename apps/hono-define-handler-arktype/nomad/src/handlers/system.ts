import { Hono } from 'hono'
import { putSystemGcHandler, putSystemReconcileSummariesHandler } from '../routes'

export const systemHandler = new Hono()
  .put(
    '/system/gc',
    putSystemGcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/system/reconcile/summaries',
    putSystemReconcileSummariesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
