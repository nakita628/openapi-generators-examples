import { Hono } from 'hono'
import {
  getAdminMappingsHandler,
  postAdminMappingsHandler,
  deleteAdminMappingsHandler,
  postAdminMappingsFindByMetadataHandler,
  postAdminMappingsImportHandler,
  postAdminMappingsRemoveByMetadataHandler,
  postAdminMappingsResetHandler,
  postAdminMappingsSaveHandler,
  getAdminMappingsStubMappingIdHandler,
  putAdminMappingsStubMappingIdHandler,
  deleteAdminMappingsStubMappingIdHandler,
  postAdminNearMissesRequestHandler,
  postAdminNearMissesRequestPatternHandler,
  postAdminRecordingsSnapshotHandler,
  postAdminRecordingsStartHandler,
  getAdminRecordingsStatusHandler,
  postAdminRecordingsStopHandler,
  getAdminRequestsHandler,
  deleteAdminRequestsHandler,
  postAdminRequestsCountHandler,
  postAdminRequestsFindHandler,
  postAdminRequestsRemoveHandler,
  postAdminRequestsRemoveByMetadataHandler,
  postAdminRequestsResetHandler,
  getAdminRequestsUnmatchedHandler,
  getAdminRequestsUnmatchedNearMissesHandler,
  getAdminRequestsRequestIdHandler,
  deleteAdminRequestsRequestIdHandler,
  postAdminResetHandler,
  getAdminScenariosHandler,
  postAdminScenariosResetHandler,
  postAdminSettingsHandler,
  postAdminShutdownHandler,
} from '../routes'

export const adminHandler = new Hono()
  .get(
    '/__admin/mappings',
    getAdminMappingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/mappings',
    postAdminMappingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/__admin/mappings',
    deleteAdminMappingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/mappings/find-by-metadata',
    postAdminMappingsFindByMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/mappings/import',
    postAdminMappingsImportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/mappings/remove-by-metadata',
    postAdminMappingsRemoveByMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/mappings/reset',
    postAdminMappingsResetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/mappings/save',
    postAdminMappingsSaveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/__admin/mappings/:stubMappingId',
    getAdminMappingsStubMappingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/__admin/mappings/:stubMappingId',
    putAdminMappingsStubMappingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/__admin/mappings/:stubMappingId',
    deleteAdminMappingsStubMappingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/near-misses/request',
    postAdminNearMissesRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/near-misses/request-pattern',
    postAdminNearMissesRequestPatternHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/recordings/snapshot',
    postAdminRecordingsSnapshotHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/recordings/start',
    postAdminRecordingsStartHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/__admin/recordings/status',
    getAdminRecordingsStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/recordings/stop',
    postAdminRecordingsStopHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/__admin/requests',
    getAdminRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/__admin/requests',
    deleteAdminRequestsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/requests/count',
    postAdminRequestsCountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/requests/find',
    postAdminRequestsFindHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/requests/remove',
    postAdminRequestsRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/requests/remove-by-metadata',
    postAdminRequestsRemoveByMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/requests/reset',
    postAdminRequestsResetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/__admin/requests/unmatched',
    getAdminRequestsUnmatchedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/__admin/requests/unmatched/near-misses',
    getAdminRequestsUnmatchedNearMissesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/__admin/requests/:requestId',
    getAdminRequestsRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/__admin/requests/:requestId',
    deleteAdminRequestsRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/reset',
    postAdminResetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/__admin/scenarios',
    getAdminScenariosHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/scenarios/reset',
    postAdminScenariosResetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/settings',
    postAdminSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/__admin/shutdown',
    postAdminShutdownHandler(async (c) => { throw new Error('Not implemented') }),
  )
