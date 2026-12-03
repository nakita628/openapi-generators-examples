import { Hono } from 'hono'
import {
  getApiV2NodesHandler,
  getApiV3NodesHandler,
  getApiV2ContextsHandler,
  getApiV3ContextsHandler,
  getApiV2QHandler,
  getApiV3QHandler,
  getApiV1InfoHandler,
  getApiV1ChartsHandler,
  getApiV1ChartHandler,
  getApiV1ContextsHandler,
  getApiV1ContextHandler,
  getApiV3ContextHandler,
  getApiV1ConfigHandler,
  postApiV1ConfigHandler,
  getApiV2DataHandler,
  getApiV3DataHandler,
  getApiV1DataHandler,
  getApiV1AllmetricsHandler,
  getApiV1BadgeSvgHandler,
  getApiV3BadgeSvgHandler,
  getApiV3AllmetricsHandler,
  getApiV3AlertsHandler,
  getApiV3AlertTransitionsHandler,
  getApiV3AlertConfigHandler,
  getApiV3VariableHandler,
  getApiV3InfoHandler,
  getApiV3NodeInstancesHandler,
  getApiV3StreamPathHandler,
  getApiV3VersionsHandler,
  getApiV3ProgressHandler,
  getApiV3FunctionHandler,
  postApiV3FunctionHandler,
  getApiV3FunctionsHandler,
  getApiV3ConfigHandler,
  postApiV3ConfigHandler,
  getApiV3SettingsHandler,
  putApiV3SettingsHandler,
  getApiV3StreamInfoHandler,
  postApiV3RtcOfferHandler,
  getApiV3ClaimHandler,
  getApiV3BearerProtectionHandler,
  getApiV3BearerGetTokenHandler,
  getApiV3MeHandler,
  getApiV2WeightsHandler,
  getApiV2AlertsHandler,
  getApiV2AlertTransitionsHandler,
  getApiV2AlertConfigHandler,
  getApiV2InfoHandler,
  getApiV2NodeInstancesHandler,
  getApiV2VersionsHandler,
  getApiV2ProgressHandler,
  getApiV2FunctionsHandler,
  postApiV2RtcOfferHandler,
  getApiV2ClaimHandler,
  getApiV2BearerProtectionHandler,
  getApiV2BearerGetTokenHandler,
  getApiV3WeightsHandler,
  getApiV1WeightsHandler,
  getApiV1MetricCorrelationsHandler,
  getApiV1FunctionHandler,
  getApiV1FunctionsHandler,
  getApiV1AlarmsHandler,
  getApiV1AlarmsValuesHandler,
  getApiV1AlarmLogHandler,
  getApiV1AlarmCountHandler,
  getApiV1AlarmVariablesHandler,
  getApiV1ManageHealthHandler,
  getApiV1AclkHandler,
  getApiV1VariableHandler,
  getApiV1RegistryHandler,
  getApiV1DbengineStatsHandler,
  getApiV1MlInfoHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v2/nodes',
    getApiV2NodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/nodes',
    getApiV3NodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/contexts',
    getApiV2ContextsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/contexts',
    getApiV3ContextsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/q',
    getApiV2QHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/q',
    getApiV3QHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/info',
    getApiV1InfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/charts',
    getApiV1ChartsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chart',
    getApiV1ChartHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/contexts',
    getApiV1ContextsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/context',
    getApiV1ContextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/context',
    getApiV3ContextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config',
    getApiV1ConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/config',
    postApiV1ConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/data',
    getApiV2DataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/data',
    getApiV3DataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/data',
    getApiV1DataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/allmetrics',
    getApiV1AllmetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/badge.svg',
    getApiV1BadgeSvgHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/badge.svg',
    getApiV3BadgeSvgHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/allmetrics',
    getApiV3AllmetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/alerts',
    getApiV3AlertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/alert_transitions',
    getApiV3AlertTransitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/alert_config',
    getApiV3AlertConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/variable',
    getApiV3VariableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/info',
    getApiV3InfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/node_instances',
    getApiV3NodeInstancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/stream_path',
    getApiV3StreamPathHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/versions',
    getApiV3VersionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/progress',
    getApiV3ProgressHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/function',
    getApiV3FunctionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/function',
    postApiV3FunctionHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/functions',
    getApiV3FunctionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/config',
    getApiV3ConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/config',
    postApiV3ConfigHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/settings',
    getApiV3SettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v3/settings',
    putApiV3SettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/stream_info',
    getApiV3StreamInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/rtc_offer',
    postApiV3RtcOfferHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/claim',
    getApiV3ClaimHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/bearer_protection',
    getApiV3BearerProtectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/bearer_get_token',
    getApiV3BearerGetTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/me',
    getApiV3MeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/weights',
    getApiV2WeightsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/alerts',
    getApiV2AlertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/alert_transitions',
    getApiV2AlertTransitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/alert_config',
    getApiV2AlertConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/info',
    getApiV2InfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/node_instances',
    getApiV2NodeInstancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/versions',
    getApiV2VersionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/progress',
    getApiV2ProgressHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/functions',
    getApiV2FunctionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/rtc_offer',
    postApiV2RtcOfferHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/claim',
    getApiV2ClaimHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/bearer_protection',
    getApiV2BearerProtectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/bearer_get_token',
    getApiV2BearerGetTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/weights',
    getApiV3WeightsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/weights',
    getApiV1WeightsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/metric_correlations',
    getApiV1MetricCorrelationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/function',
    getApiV1FunctionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/functions',
    getApiV1FunctionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/alarms',
    getApiV1AlarmsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/alarms_values',
    getApiV1AlarmsValuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/alarm_log',
    getApiV1AlarmLogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/alarm_count',
    getApiV1AlarmCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/alarm_variables',
    getApiV1AlarmVariablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/manage/health',
    getApiV1ManageHealthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/aclk',
    getApiV1AclkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/variable',
    getApiV1VariableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/registry',
    getApiV1RegistryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dbengine_stats',
    getApiV1DbengineStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/ml_info',
    getApiV1MlInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
