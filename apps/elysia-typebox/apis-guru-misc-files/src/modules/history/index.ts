import { Elysia, t } from 'elysia'
import { ActionEntitySchema } from '../../components/schemas'
import { HistoryModel } from './model'

export const history = new Elysia()
  .model({ ActionEntity: ActionEntitySchema })
  .get('/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: HistoryModel.HistoryListQuery,
    response: {
      200: HistoryModel.HistoryListResponse200,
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
      tags: ['history'],
      summary: 'List site full action history.',
      description: 'List site full action history.',
      operationId: 'HistoryList',
    },
  })
  .get('/history/files/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HistoryModel.HistoryListForFileParams,
    query: HistoryModel.HistoryListForFileQuery,
    response: {
      200: HistoryModel.HistoryListForFileResponse200,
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
      tags: ['history'],
      summary: 'List history for specific file.',
      description: 'List history for specific file.',
      operationId: 'HistoryListForFile',
    },
  })
  .get('/history/folders/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HistoryModel.HistoryListForFolderParams,
    query: HistoryModel.HistoryListForFolderQuery,
    response: {
      200: HistoryModel.HistoryListForFolderResponse200,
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
      tags: ['history'],
      summary: 'List history for specific folder.',
      description: 'List history for specific folder.',
      operationId: 'HistoryListForFolder',
    },
  })
  .get('/history/login', ({ query }) => { throw new Error('Not implemented') }, {
    query: HistoryModel.HistoryListLoginsQuery,
    response: {
      200: HistoryModel.HistoryListLoginsResponse200,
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
      tags: ['history'],
      summary: 'List site login history.',
      description: 'List site login history.',
      operationId: 'HistoryListLogins',
    },
  })
  .get('/history/users/:user_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HistoryModel.HistoryListForUserParams,
    query: HistoryModel.HistoryListForUserQuery,
    response: {
      200: HistoryModel.HistoryListForUserResponse200,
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
      tags: ['history'],
      summary: 'List history for specific user.',
      description: 'List history for specific user.',
      operationId: 'HistoryListForUser',
    },
  })
