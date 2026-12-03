import { Hono } from 'hono'
import {
  getApiApplicationIndexHandler,
  postApiApplicationIndexHandler,
  postApiApplicationDeployHandler,
  deleteApiApplicationDeployHandler,
  getApiApplicationIdHandler,
  deleteApiApplicationIdHandler,
  getApiFilterHandler,
  postApiFilterHandler,
  getApiFilterFileIdHandler,
  getApiFilterIdHandler,
  deleteApiFilterIdHandler,
  getApiOamTypeHandler,
  postApiOamTypeHandler,
  getApiPatternHandler,
  postApiPatternHandler,
  postApiPatternDeployHandler,
  deleteApiPatternDeployHandler,
  getApiPatternIdHandler,
  deleteApiPatternIdHandler,
  getApiPerfProfileHandler,
  getApiPerfProfileResultHandler,
  getApiPerfProfileResultIdHandler,
  getApiProviderHandler,
  getApiProviderCapabilitiesHandler,
  getApiProviderExtensionHandler,
  getApiProvidersHandler,
  postApiSystemAdapterManageHandler,
  deleteApiSystemAdapterManageHandler,
  postApiSystemAdapterOperationHandler,
  getApiSystemAdaptersHandler,
  postApiSystemKubernetesHandler,
  deleteApiSystemKubernetesHandler,
  postApiSystemKubernetesContextsHandler,
  getApiSystemKubernetesPingHandler,
  getApiSystemMeshsyncGrafanaHandler,
  getApiSystemMeshsyncPrometheusHandler,
  getApiSystemSyncHandler,
  getApiSystemVersionHandler,
  postApiTelemetryMetricsBoardImportHandler,
  postApiTelemetryMetricsBoardsHandler,
  getApiTelemetryMetricsConfigHandler,
  postApiTelemetryMetricsConfigHandler,
  deleteApiTelemetryMetricsConfigHandler,
  getApiTelemetryMetricsGrafanaBoardsHandler,
  postApiTelemetryMetricsGrafanaBoardsHandler,
  getApiTelemetryMetricsGrafanaConfigHandler,
  postApiTelemetryMetricsGrafanaConfigHandler,
  deleteApiTelemetryMetricsGrafanaConfigHandler,
  getApiTelemetryMetricsGrafanaPingHandler,
  getApiTelemetryMetricsGrafanaQueryHandler,
  getApiTelemetryMetricsGrafanaScanHandler,
  getApiTelemetryMetricsPingHandler,
  getApiTelemetryMetricsQueryHandler,
  getApiTelemetryMetricsStaticBoardHandler,
  getApiUserLoginHandler,
  getApiUserLogoutHandler,
  getApiUserPerformanceProfilesHandler,
  postApiUserPerformanceProfilesHandler,
  getApiUserPerformanceProfilesResultsHandler,
  getApiUserPerformanceProfilesIdHandler,
  deleteApiUserPerformanceProfilesIdHandler,
  getApiUserPerformanceProfilesIdResultsHandler,
  getApiUserPerformanceProfilesIdRunHandler,
  getApiUserPrefsHandler,
  postApiUserPrefsHandler,
  getApiUserPrefsPerfHandler,
  postApiUserPrefsPerfHandler,
  deleteApiUserPrefsPerfHandler,
  getApiUserSchedulesHandler,
  postApiUserSchedulesHandler,
  getApiUserSchedulesIdHandler,
  deleteApiUserSchedulesIdHandler,
  getApiUserTokenHandler,
  postApiUserTokenHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/application/',
    getApiApplicationIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/application/',
    postApiApplicationIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/application/deploy',
    postApiApplicationDeployHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/application/deploy',
    deleteApiApplicationDeployHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/application/:id',
    getApiApplicationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/application/:id',
    deleteApiApplicationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/filter',
    getApiFilterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/filter',
    postApiFilterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/filter/file/:id',
    getApiFilterFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/filter/:id',
    getApiFilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/filter/:id',
    deleteApiFilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/oam/:type',
    getApiOamTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/oam/:type',
    postApiOamTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pattern',
    getApiPatternHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pattern',
    postApiPatternHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pattern/deploy',
    postApiPatternDeployHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/pattern/deploy',
    deleteApiPatternDeployHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pattern/:id',
    getApiPatternIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/pattern/:id',
    deleteApiPatternIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/perf/profile',
    getApiPerfProfileHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/perf/profile/result',
    getApiPerfProfileResultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/perf/profile/result/:id',
    getApiPerfProfileResultIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/provider',
    getApiProviderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/provider/capabilities',
    getApiProviderCapabilitiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/provider/extension',
    getApiProviderExtensionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/providers',
    getApiProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/system/adapter/manage',
    postApiSystemAdapterManageHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/system/adapter/manage',
    deleteApiSystemAdapterManageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/system/adapter/operation',
    postApiSystemAdapterOperationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system/adapters',
    getApiSystemAdaptersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/system/kubernetes',
    postApiSystemKubernetesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/system/kubernetes',
    deleteApiSystemKubernetesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/system/kubernetes/contexts',
    postApiSystemKubernetesContextsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system/kubernetes/ping',
    getApiSystemKubernetesPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system/meshsync/grafana',
    getApiSystemMeshsyncGrafanaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system/meshsync/prometheus',
    getApiSystemMeshsyncPrometheusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system/sync',
    getApiSystemSyncHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/system/version',
    getApiSystemVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/telemetry/metrics/board_import',
    postApiTelemetryMetricsBoardImportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/telemetry/metrics/boards',
    postApiTelemetryMetricsBoardsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/telemetry/metrics/config',
    getApiTelemetryMetricsConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/telemetry/metrics/config',
    postApiTelemetryMetricsConfigHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/telemetry/metrics/config',
    deleteApiTelemetryMetricsConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/telemetry/metrics/grafana/boards',
    getApiTelemetryMetricsGrafanaBoardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/telemetry/metrics/grafana/boards',
    postApiTelemetryMetricsGrafanaBoardsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/telemetry/metrics/grafana/config',
    getApiTelemetryMetricsGrafanaConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/telemetry/metrics/grafana/config',
    postApiTelemetryMetricsGrafanaConfigHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/telemetry/metrics/grafana/config',
    deleteApiTelemetryMetricsGrafanaConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/telemetry/metrics/grafana/ping',
    getApiTelemetryMetricsGrafanaPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/telemetry/metrics/grafana/query',
    getApiTelemetryMetricsGrafanaQueryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/telemetry/metrics/grafana/scan',
    getApiTelemetryMetricsGrafanaScanHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/telemetry/metrics/ping',
    getApiTelemetryMetricsPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/telemetry/metrics/query',
    getApiTelemetryMetricsQueryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/telemetry/metrics/static-board',
    getApiTelemetryMetricsStaticBoardHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/login',
    getApiUserLoginHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/logout',
    getApiUserLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/performance/profiles',
    getApiUserPerformanceProfilesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/performance/profiles',
    postApiUserPerformanceProfilesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/performance/profiles/results',
    getApiUserPerformanceProfilesResultsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/performance/profiles/:id',
    getApiUserPerformanceProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user/performance/profiles/:id',
    deleteApiUserPerformanceProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/performance/profiles/:id/results',
    getApiUserPerformanceProfilesIdResultsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/performance/profiles/:id/run',
    getApiUserPerformanceProfilesIdRunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/prefs',
    getApiUserPrefsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/prefs',
    postApiUserPrefsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/prefs/perf',
    getApiUserPrefsPerfHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/prefs/perf',
    postApiUserPrefsPerfHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user/prefs/perf',
    deleteApiUserPrefsPerfHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/schedules',
    getApiUserSchedulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/schedules',
    postApiUserSchedulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/schedules/:id',
    getApiUserSchedulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/user/schedules/:id',
    deleteApiUserSchedulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/user/token',
    getApiUserTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/user/token',
    postApiUserTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
