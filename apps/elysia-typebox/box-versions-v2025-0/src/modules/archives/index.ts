import { Elysia, t } from 'elysia'
import { ArchiveSchema, ArchivesSchema, ClientErrorSchema } from '../../components/schemas'
import { ArchivesModel } from './model'

export const archives = new Elysia()
  .model({ Archive: ArchiveSchema, Archives: ArchivesSchema, ClientError: ClientErrorSchema })
  .get('/archives', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ArchivesModel.getArchivesV20250Query,
    headers: ArchivesModel.getArchivesV20250Headers,
    response: {
      200: 'Archives',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      500: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Archives'],
      summary: 'List archives',
      description:
        'Retrieves archives for an enterprise.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
      operationId: 'get_archives_v2025.0',
    },
  })
  .post('/archives', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ArchivesModel.postArchivesV20250Headers,
    body: ArchivesModel.postArchivesV20250Body,
    response: {
      201: 'Archive',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      409: 'ClientError',
      500: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Archives'],
      summary: 'Create archive',
      description:
        'Creates an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
      operationId: 'post_archives_v2025.0',
    },
  })
  .put('/archives/:archive_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ArchivesModel.putArchivesIdV20250Params,
    headers: ArchivesModel.putArchivesIdV20250Headers,
    body: ArchivesModel.putArchivesIdV20250Body,
    response: {
      200: 'Archive',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      500: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Archives'],
      summary: 'Update archive',
      description:
        'Updates an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
      operationId: 'put_archives_id_v2025.0',
    },
  })
  .delete('/archives/:archive_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ArchivesModel.deleteArchivesIdV20250Params,
    headers: ArchivesModel.deleteArchivesIdV20250Headers,
    response: {
      204: t.Void(),
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      500: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Archives'],
      summary: 'Delete archive',
      description:
        'Permanently deletes an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).\n\n<Danger>\nThis endpoint is currently unavailable. Please contact support for assistance.\n</Danger>',
      operationId: 'delete_archives_id_v2025.0',
    },
  })
