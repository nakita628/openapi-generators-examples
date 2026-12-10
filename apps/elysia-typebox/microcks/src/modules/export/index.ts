import { Elysia } from 'elysia'
import { ExportModel } from './model'

export const exportModule = new Elysia().get('/export', ({ query }) => { throw new Error('Not implemented') }, {
  query: ExportModel.exportSnapshotQuery,
  response: { 200: ExportModel.exportSnapshotResponse200 },
  detail: {
    tags: ['mock'],
    summary: 'Export a snapshot',
    description: 'Export a repostiory snapshot with requested services',
    operationId: 'exportSnapshot',
    security: [{ 'jwt-bearer': ['admin'] }],
  },
})
