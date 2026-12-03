import { Elysia, t } from 'elysia'
import { DatabasesModel } from './model'

export const databases = new Elysia()
  .get('/databases', () => { throw new Error('Not implemented') }, {
    response: {
      200: DatabasesModel.listDatabasesResponse200,
      401: DatabasesModel.listDatabasesResponse401,
      403: DatabasesModel.listDatabasesResponse403,
    },
    detail: {
      tags: ['Databases'],
      summary: 'List Databases',
      description:
        'Secrets are stripped: `personal_access_token` is replaced by `hasPat` (boolean)\nand `local_path` is excluded.\n',
      operationId: 'listDatabases',
    },
  })
  .post('/databases', ({ body }) => { throw new Error('Not implemented') }, {
    body: DatabasesModel.createDatabaseBody,
    response: {
      201: DatabasesModel.createDatabaseResponse201,
      400: DatabasesModel.createDatabaseResponse400,
      401: DatabasesModel.createDatabaseResponse401,
      403: DatabasesModel.createDatabaseResponse403,
      409: DatabasesModel.createDatabaseResponse409,
      422: DatabasesModel.createDatabaseResponse422,
    },
    detail: {
      tags: ['Databases'],
      summary: 'Link Database',
      description:
        'Clones the repository, validates its PCD manifest, and processes dependencies.\nThis is synchronous and may take several seconds for large repositories.\n\nField dependencies:\n- `personal_access_token` requires `git_user_name` and `git_user_email`\n- `local_ops_enabled` requires `personal_access_token`\n- `conflict_strategy` is only accepted without a PAT, or with PAT + `local_ops_enabled`\n',
      operationId: 'createDatabase',
    },
  })
  .get('/databases/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.getDatabaseParams,
    response: {
      200: DatabasesModel.getDatabaseResponse200,
      401: DatabasesModel.getDatabaseResponse401,
      403: DatabasesModel.getDatabaseResponse403,
      404: DatabasesModel.getDatabaseResponse404,
    },
    detail: {
      tags: ['Databases'],
      summary: 'Get Database',
      description:
        'Secrets are stripped: `personal_access_token` is replaced by `hasPat` (boolean)\nand `local_path` is excluded.\n',
      operationId: 'getDatabase',
    },
  })
  .delete('/databases/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.deleteDatabaseParams,
    response: {
      204: t.Void(),
      401: DatabasesModel.deleteDatabaseResponse401,
      403: DatabasesModel.deleteDatabaseResponse403,
      404: DatabasesModel.deleteDatabaseResponse404,
    },
    detail: {
      tags: ['Databases'],
      summary: 'Unlink Database',
      description:
        'Removes the database row, deletes the cloned repository from disk,\nand cancels any scheduled sync jobs.\n',
      operationId: 'deleteDatabase',
    },
  })
  .patch('/databases/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.updateDatabaseParams,
    body: DatabasesModel.updateDatabaseBody,
    response: {
      200: DatabasesModel.updateDatabaseResponse200,
      400: DatabasesModel.updateDatabaseResponse400,
      401: DatabasesModel.updateDatabaseResponse401,
      403: DatabasesModel.updateDatabaseResponse403,
      404: DatabasesModel.updateDatabaseResponse404,
      409: DatabasesModel.updateDatabaseResponse409,
    },
    detail: {
      tags: ['Databases'],
      summary: 'Update Database',
      description:
        'Partial update. Only the provided fields are changed. Unknown fields\nare silently ignored.\n\nField dependencies:\n- `personal_access_token` requires `git_user_name` and `git_user_email`\n- `local_ops_enabled` requires `personal_access_token`\n- `conflict_strategy` is only accepted without a PAT, or with PAT + `local_ops_enabled`\n',
      operationId: 'updateDatabase',
    },
  })
  .post('/databases/:id/sync', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabasesModel.syncDatabaseParams,
    response: {
      202: DatabasesModel.syncDatabaseResponse202,
      400: DatabasesModel.syncDatabaseResponse400,
      401: DatabasesModel.syncDatabaseResponse401,
      403: DatabasesModel.syncDatabaseResponse403,
      404: DatabasesModel.syncDatabaseResponse404,
    },
    detail: {
      tags: ['Databases'],
      summary: 'Trigger Sync',
      description:
        'Async. Enqueues a `pcd.sync` job and returns 202 with the job ID.\nPoll `GET /api/v1/jobs/{jobId}` for completion.\n',
      operationId: 'syncDatabase',
    },
  })
