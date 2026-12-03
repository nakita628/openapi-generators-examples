import { Elysia, t } from 'elysia'
import { ImportModel } from './model'

export const importModule = new Elysia().post('/import', ({ body }) => { throw new Error('Not implemented') }, {
  body: ImportModel.importSnapshotBody,
  response: { 201: t.Void() },
  detail: {
    tags: ['mock'],
    summary: 'Import a snapshot',
    description: 'Import a repository snapshot previsouly exported into Microcks',
    operationId: 'importSnapshot',
    security: [{ 'jwt-bearer': ['admin'] }],
  },
})
