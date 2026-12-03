import { Elysia, t } from 'elysia'
import { FileMigrationEntitySchema } from '../../components/schemas'
import { FileMigrationsModel } from './model'

export const fileMigrations = new Elysia()
  .model({ FileMigrationEntity: FileMigrationEntitySchema })
  .get('/file_migrations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FileMigrationsModel.GetFileMigrationsIdParams,
    response: {
      200: 'FileMigrationEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['file_migrations'],
      summary: 'Show File Migration',
      description: 'Show File Migration',
      operationId: 'GetFileMigrationsId',
    },
  })
