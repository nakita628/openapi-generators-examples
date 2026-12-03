import { Hono } from 'hono'
import {
  getSandboxHandler,
  postSandboxHandler,
  getSandboxPaginatedHandler,
  getSandboxForRunnerHandler,
  getSandboxSandboxIdOrNameHandler,
  deleteSandboxSandboxIdOrNameHandler,
  postSandboxSandboxIdOrNameRecoverHandler,
  postSandboxSandboxIdOrNameStartHandler,
  postSandboxSandboxIdOrNameStopHandler,
  postSandboxSandboxIdOrNamePauseHandler,
  postSandboxSandboxIdOrNameResizeHandler,
  putSandboxSandboxIdOrNameLabelsHandler,
  putSandboxSandboxIdStateHandler,
  postSandboxSandboxIdOrNameBackupHandler,
  postSandboxSandboxIdOrNameSnapshotHandler,
  postSandboxSandboxIdOrNameForkHandler,
  getSandboxSandboxIdOrNameForksHandler,
  getSandboxSandboxIdOrNameParentHandler,
  getSandboxSandboxIdOrNameAncestorsHandler,
  postSandboxSandboxIdOrNamePublicIsPublicHandler,
  postSandboxSandboxIdLastActivityHandler,
  postSandboxSandboxIdOrNameAutostopIntervalHandler,
  postSandboxSandboxIdOrNameAutoarchiveIntervalHandler,
  postSandboxSandboxIdOrNameAutodeleteIntervalHandler,
  postSandboxSandboxIdOrNameNetworkSettingsHandler,
  postSandboxSandboxIdOrNameArchiveHandler,
  getSandboxSandboxIdOrNamePortsPortPreviewUrlHandler,
  getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlHandler,
  postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpireHandler,
  getSandboxSandboxIdOrNameBuildLogsHandler,
  getSandboxSandboxIdOrNameBuildLogsUrlHandler,
  postSandboxSandboxIdOrNameSshAccessHandler,
  deleteSandboxSandboxIdOrNameSshAccessHandler,
  getSandboxSshAccessValidateHandler,
  getSandboxSandboxIdToolboxProxyUrlHandler,
  getSandboxSandboxIdOrganizationHandler,
  getSandboxSandboxIdRegionQuotaHandler,
  getSandboxSandboxIdTelemetryLogsHandler,
  getSandboxSandboxIdTelemetryTracesHandler,
  getSandboxSandboxIdTelemetryTracesTraceIdHandler,
  getSandboxSandboxIdTelemetryMetricsHandler,
} from '../routes'

export const sandboxHandler = new Hono()
  .get(
    '/sandbox',
    getSandboxHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox',
    postSandboxHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/paginated',
    getSandboxPaginatedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/for-runner',
    getSandboxForRunnerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxIdOrName',
    getSandboxSandboxIdOrNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sandbox/:sandboxIdOrName',
    deleteSandboxSandboxIdOrNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/recover',
    postSandboxSandboxIdOrNameRecoverHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/start',
    postSandboxSandboxIdOrNameStartHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/stop',
    postSandboxSandboxIdOrNameStopHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/pause',
    postSandboxSandboxIdOrNamePauseHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/resize',
    postSandboxSandboxIdOrNameResizeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sandbox/:sandboxIdOrName/labels',
    putSandboxSandboxIdOrNameLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sandbox/:sandboxId/state',
    putSandboxSandboxIdStateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/backup',
    postSandboxSandboxIdOrNameBackupHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/snapshot',
    postSandboxSandboxIdOrNameSnapshotHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/fork',
    postSandboxSandboxIdOrNameForkHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxIdOrName/forks',
    getSandboxSandboxIdOrNameForksHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxIdOrName/parent',
    getSandboxSandboxIdOrNameParentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxIdOrName/ancestors',
    getSandboxSandboxIdOrNameAncestorsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/public/:isPublic',
    postSandboxSandboxIdOrNamePublicIsPublicHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxId/last-activity',
    postSandboxSandboxIdLastActivityHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/autostop/:interval',
    postSandboxSandboxIdOrNameAutostopIntervalHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/autoarchive/:interval',
    postSandboxSandboxIdOrNameAutoarchiveIntervalHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/autodelete/:interval',
    postSandboxSandboxIdOrNameAutodeleteIntervalHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/network-settings',
    postSandboxSandboxIdOrNameNetworkSettingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/archive',
    postSandboxSandboxIdOrNameArchiveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxIdOrName/ports/:port/preview-url',
    getSandboxSandboxIdOrNamePortsPortPreviewUrlHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxIdOrName/ports/:port/signed-preview-url',
    getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sandbox/:sandboxIdOrName/ports/:port/signed-preview-url/:token/expire',
    postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpireHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sandbox/:sandboxIdOrName/build-logs',
    getSandboxSandboxIdOrNameBuildLogsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxIdOrName/build-logs-url',
    getSandboxSandboxIdOrNameBuildLogsUrlHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/:sandboxIdOrName/ssh-access',
    postSandboxSandboxIdOrNameSshAccessHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sandbox/:sandboxIdOrName/ssh-access',
    deleteSandboxSandboxIdOrNameSshAccessHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/ssh-access/validate',
    getSandboxSshAccessValidateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxId/toolbox-proxy-url',
    getSandboxSandboxIdToolboxProxyUrlHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxId/organization',
    getSandboxSandboxIdOrganizationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxId/region-quota',
    getSandboxSandboxIdRegionQuotaHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxId/telemetry/logs',
    getSandboxSandboxIdTelemetryLogsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxId/telemetry/traces',
    getSandboxSandboxIdTelemetryTracesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxId/telemetry/traces/:traceId',
    getSandboxSandboxIdTelemetryTracesTraceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxId/telemetry/metrics',
    getSandboxSandboxIdTelemetryMetricsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
