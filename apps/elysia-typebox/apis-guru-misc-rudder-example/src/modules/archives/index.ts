import { Elysia, t } from 'elysia'
import { ArchivesModel } from './model'

export const archives = new Elysia()
  .get('/archives/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ArchivesModel.exportModuleQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Archives'],
      summary: 'Get a ZIP archive of the requested items and their dependencies',
      description:
        'Get a ZIP archive or rules, directives, techniques and groups with optionally their dependencies',
      operationId: 'export',
    },
  })
  .post('/archives/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ArchivesModel.importModuleBody,
    response: { 200: ArchivesModel.importModuleResponse200 },
    detail: {
      tags: ['Archives'],
      summary: 'Import a ZIP archive of policies into Rudder',
      description:
        'Import a ZIP archive of techniques, directives, groups and rules in a saved in a normalized format into Rudder',
      operationId: 'import',
    },
  })
