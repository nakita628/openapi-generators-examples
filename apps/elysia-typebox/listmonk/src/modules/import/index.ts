import { Elysia } from 'elysia'
import { ImportStatusSchema } from '../../components/schemas'
import { ImportModel } from './model'

export const importModule = new Elysia()
  .model({ ImportStatus: ImportStatusSchema })
  .get('/import/subscribers', () => { throw new Error('Not implemented') }, {
    response: { 200: ImportModel.getImportSubscribersResponse200 },
    detail: {
      tags: ['Import'],
      description: 'returns import status.',
      operationId: 'getImportSubscribers',
    },
  })
  .post('/import/subscribers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImportModel.importSubscribersBody,
    response: { 200: ImportModel.importSubscribersResponse200 },
    detail: {
      tags: ['Import'],
      description:
        'handles the uploading and bulk importing of a ZIP file of one or more CSV files.',
      operationId: 'importSubscribers',
    },
  })
  .delete('/import/subscribers', () => { throw new Error('Not implemented') }, {
    response: { 200: ImportModel.stopImportSubscribersResponse200 },
    detail: {
      tags: ['Import'],
      description: 'sends a stop signal to the importer.',
      operationId: 'stopImportSubscribers',
    },
  })
  .get('/import/subscribers/logs', () => { throw new Error('Not implemented') }, {
    response: { 200: ImportModel.getImportSubscriberLogsResponse200 },
    detail: {
      tags: ['Import'],
      description: 'returns import logs from an ongoing import',
      operationId: 'getImportSubscriberLogs',
    },
  })
