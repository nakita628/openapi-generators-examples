import { Elysia, t } from 'elysia'
import { SystemModel } from './model'

export const system = new Elysia()
  .put('/system/gc', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SystemModel.PutSystemGCQuery,
    headers: SystemModel.PutSystemGCHeaders,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: { tags: ['System'], operationId: 'PutSystemGC', security: [{ 'X-Nomad-Token': [] }] },
  })
  .put('/system/reconcile/summaries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SystemModel.PutSystemReconcileSummariesQuery,
    headers: SystemModel.PutSystemReconcileSummariesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['System'],
      operationId: 'PutSystemReconcileSummaries',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
