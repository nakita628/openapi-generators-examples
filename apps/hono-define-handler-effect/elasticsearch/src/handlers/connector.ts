import { Hono } from 'hono'
import {
  putConnectorConnectorIdCheckInHandler,
  getConnectorConnectorIdHandler,
  putConnectorConnectorIdHandler,
  deleteConnectorConnectorIdHandler,
  getConnectorHandler,
  putConnectorHandler,
  postConnectorHandler,
  putConnectorSyncJobConnectorSyncJobIdCancelHandler,
  putConnectorSyncJobConnectorSyncJobIdCheckInHandler,
  putConnectorSyncJobConnectorSyncJobIdClaimHandler,
  getConnectorSyncJobConnectorSyncJobIdHandler,
  deleteConnectorSyncJobConnectorSyncJobIdHandler,
  putConnectorSyncJobConnectorSyncJobIdErrorHandler,
  getConnectorSyncJobHandler,
  postConnectorSyncJobHandler,
  putConnectorSyncJobConnectorSyncJobIdStatsHandler,
  putConnectorConnectorIdFilteringActivateHandler,
  putConnectorConnectorIdApiKeyIdHandler,
  putConnectorConnectorIdConfigurationHandler,
  putConnectorConnectorIdErrorHandler,
  putConnectorConnectorIdFeaturesHandler,
  putConnectorConnectorIdFilteringHandler,
  putConnectorConnectorIdFilteringValidationHandler,
  putConnectorConnectorIdIndexNameHandler,
  putConnectorConnectorIdNameHandler,
  putConnectorConnectorIdNativeHandler,
  putConnectorConnectorIdPipelineHandler,
  putConnectorConnectorIdSchedulingHandler,
  putConnectorConnectorIdServiceTypeHandler,
  putConnectorConnectorIdStatusHandler,
} from '../routes'

export const connectorHandler = new Hono()
  .put(
    '/_connector/:connector_id/_check_in',
    putConnectorConnectorIdCheckInHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_connector/:connector_id',
    getConnectorConnectorIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id',
    putConnectorConnectorIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_connector/:connector_id',
    deleteConnectorConnectorIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_connector',
    getConnectorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector',
    putConnectorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_connector',
    postConnectorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_cancel',
    putConnectorSyncJobConnectorSyncJobIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_check_in',
    putConnectorSyncJobConnectorSyncJobIdCheckInHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_claim',
    putConnectorSyncJobConnectorSyncJobIdClaimHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_connector/_sync_job/:connector_sync_job_id',
    getConnectorSyncJobConnectorSyncJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_connector/_sync_job/:connector_sync_job_id',
    deleteConnectorSyncJobConnectorSyncJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_error',
    putConnectorSyncJobConnectorSyncJobIdErrorHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_connector/_sync_job',
    getConnectorSyncJobHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_connector/_sync_job',
    postConnectorSyncJobHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/_sync_job/:connector_sync_job_id/_stats',
    putConnectorSyncJobConnectorSyncJobIdStatsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_filtering/_activate',
    putConnectorConnectorIdFilteringActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_api_key_id',
    putConnectorConnectorIdApiKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_configuration',
    putConnectorConnectorIdConfigurationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_error',
    putConnectorConnectorIdErrorHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_features',
    putConnectorConnectorIdFeaturesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_filtering',
    putConnectorConnectorIdFilteringHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_filtering/_validation',
    putConnectorConnectorIdFilteringValidationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_index_name',
    putConnectorConnectorIdIndexNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_name',
    putConnectorConnectorIdNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_native',
    putConnectorConnectorIdNativeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_pipeline',
    putConnectorConnectorIdPipelineHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_scheduling',
    putConnectorConnectorIdSchedulingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_service_type',
    putConnectorConnectorIdServiceTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_connector/:connector_id/_status',
    putConnectorConnectorIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
