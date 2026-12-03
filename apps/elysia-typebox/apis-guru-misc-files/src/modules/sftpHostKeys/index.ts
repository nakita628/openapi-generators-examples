import { Elysia, t } from 'elysia'
import { SftpHostKeyEntitySchema } from '../../components/schemas'
import { SftpHostKeysModel } from './model'

export const sftpHostKeys = new Elysia()
  .model({ SftpHostKeyEntity: SftpHostKeyEntitySchema })
  .get('/sftp_host_keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: SftpHostKeysModel.GetSftpHostKeysQuery,
    response: {
      200: SftpHostKeysModel.GetSftpHostKeysResponse200,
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
      tags: ['sftp_host_keys'],
      summary: 'List Sftp Host Keys',
      description: 'List Sftp Host Keys',
      operationId: 'GetSftpHostKeys',
    },
  })
  .post('/sftp_host_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: SftpHostKeysModel.PostSftpHostKeysBody,
    response: {
      201: 'SftpHostKeyEntity',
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
      tags: ['sftp_host_keys'],
      summary: 'Create Sftp Host Key',
      description: 'Create Sftp Host Key',
      operationId: 'PostSftpHostKeys',
    },
  })
  .get('/sftp_host_keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SftpHostKeysModel.GetSftpHostKeysIdParams,
    response: {
      200: 'SftpHostKeyEntity',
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
      tags: ['sftp_host_keys'],
      summary: 'Show Sftp Host Key',
      description: 'Show Sftp Host Key',
      operationId: 'GetSftpHostKeysId',
    },
  })
  .delete('/sftp_host_keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SftpHostKeysModel.DeleteSftpHostKeysIdParams,
    response: {
      204: t.Void(),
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
      tags: ['sftp_host_keys'],
      summary: 'Delete Sftp Host Key',
      description: 'Delete Sftp Host Key',
      operationId: 'DeleteSftpHostKeysId',
    },
  })
  .patch('/sftp_host_keys/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SftpHostKeysModel.PatchSftpHostKeysIdParams,
    body: SftpHostKeysModel.PatchSftpHostKeysIdBody,
    response: {
      200: 'SftpHostKeyEntity',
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
      tags: ['sftp_host_keys'],
      summary: 'Update Sftp Host Key',
      description: 'Update Sftp Host Key',
      operationId: 'PatchSftpHostKeysId',
    },
  })
