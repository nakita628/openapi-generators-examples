import { Elysia } from 'elysia'
import { StdErrorSchema } from '../../components/schemas'
import { SyncModel } from './model'

export const sync = new Elysia()
  .model({ StdError: StdErrorSchema })
  .post('/sync/trigger', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncModel.postSyncTriggerBody,
    response: {
      200: SyncModel.postSyncTriggerResponse200,
      400: SyncModel.postSyncTriggerResponse400,
    },
    detail: {
      tags: [],
      summary: 'Trigger a sync',
      description:
        'Triggers an additional, one-off execution of specified sync(s) (for a given connection or all applicable connections if no connection is specified).',
      operationId: 'postSyncTrigger',
    },
  })
  .post('/sync/start', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncModel.postSyncStartBody,
    response: { 200: SyncModel.postSyncStartResponse200, 400: SyncModel.postSyncStartResponse400 },
    detail: {
      tags: [],
      summary: 'Start a sync',
      description:
        'Starts the schedule of specified sync(s) for a given connection or all applicable connections if no connection is specified. Upon starting the schedule, the sync will execute immediately and then continue to run at the specified frequency. If the schedule was already started, this will have no effect.',
      operationId: 'postSyncStart',
    },
  })
  .post('/sync/pause', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncModel.postSyncPauseBody,
    response: { 200: SyncModel.postSyncPauseResponse200, 400: SyncModel.postSyncPauseResponse400 },
    detail: {
      tags: [],
      summary: 'Pause a sync',
      description:
        'Pauses the schedule of specified sync(s) for a given connection or all applicable connections if no connection is specified.',
      operationId: 'postSyncPause',
    },
  })
  .get('/sync/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: SyncModel.getSyncStatusQuery,
    response: { 200: SyncModel.getSyncStatusResponse200, 400: 'StdError', 401: 'StdError' },
    detail: {
      tags: [],
      summary: 'Get sync status',
      description:
        'Get the status of specified sync(s) (for a given connection or all applicable connections if no connection is specified)',
      operationId: 'getSyncStatus',
    },
  })
  .post('/sync/:name/variant/:variant', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SyncModel.postSyncByNameVariantByVariantParams,
    body: SyncModel.postSyncByNameVariantByVariantBody,
    response: {
      200: SyncModel.postSyncByNameVariantByVariantResponse200,
      400: SyncModel.postSyncByNameVariantByVariantResponse400,
      500: SyncModel.postSyncByNameVariantByVariantResponse500,
    },
    detail: {
      tags: [],
      summary: 'Create sync variant',
      description: 'Creates a new sync variant for a specific connection',
      operationId: 'postSyncByNameVariantByVariant',
    },
  })
  .delete('/sync/:name/variant/:variant', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SyncModel.deleteSyncByNameVariantByVariantParams,
    body: SyncModel.deleteSyncByNameVariantByVariantBody,
    response: {
      200: SyncModel.deleteSyncByNameVariantByVariantResponse200,
      400: SyncModel.deleteSyncByNameVariantByVariantResponse400,
      404: SyncModel.deleteSyncByNameVariantByVariantResponse404,
      500: SyncModel.deleteSyncByNameVariantByVariantResponse500,
    },
    detail: {
      tags: [],
      summary: 'Delete sync variant',
      description: 'Deletes a sync variant for a specific connection',
      operationId: 'deleteSyncByNameVariantByVariant',
    },
  })
  .put('/sync/update-connection-frequency', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncModel.putSyncUpdateConnectionFrequencyBody,
    response: {
      200: SyncModel.putSyncUpdateConnectionFrequencyResponse200,
      400: SyncModel.putSyncUpdateConnectionFrequencyResponse400,
    },
    detail: {
      tags: [],
      summary: 'Update sync frequency',
      description:
        "Override a sync's default frequency for a specific connection, or revert to the default frequency.",
      operationId: 'putSyncUpdateConnectionFrequency',
    },
  })
