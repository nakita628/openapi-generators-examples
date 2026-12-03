import { Hono } from 'hono'
import {
  getToolsHandler,
  getToolsAcceptedTransferSyntaxesHandler,
  putToolsAcceptedTransferSyntaxesHandler,
  postToolsBulkAnonymizeHandler,
  postToolsBulkContentHandler,
  postToolsBulkDeleteHandler,
  postToolsBulkModifyHandler,
  postToolsCreateArchiveHandler,
  postToolsCreateDicomHandler,
  postToolsCreateMediaHandler,
  postToolsCreateMediaExtendedHandler,
  getToolsDefaultEncodingHandler,
  putToolsDefaultEncodingHandler,
  getToolsDicomConformanceHandler,
  postToolsDicomEchoHandler,
  postToolsExecuteScriptHandler,
  postToolsFindHandler,
  getToolsGenerateUidHandler,
  postToolsInvalidateTagsHandler,
  getToolsLogLevelHandler,
  putToolsLogLevelHandler,
  getToolsLogLevelDicomHandler,
  putToolsLogLevelDicomHandler,
  getToolsLogLevelGenericHandler,
  putToolsLogLevelGenericHandler,
  getToolsLogLevelHttpHandler,
  putToolsLogLevelHttpHandler,
  getToolsLogLevelJobsHandler,
  putToolsLogLevelJobsHandler,
  getToolsLogLevelLuaHandler,
  putToolsLogLevelLuaHandler,
  getToolsLogLevelPluginsHandler,
  putToolsLogLevelPluginsHandler,
  getToolsLogLevelSqliteHandler,
  putToolsLogLevelSqliteHandler,
  postToolsLookupHandler,
  getToolsMetricsHandler,
  putToolsMetricsHandler,
  getToolsMetricsPrometheusHandler,
  getToolsNowHandler,
  getToolsNowLocalHandler,
  postToolsReconstructHandler,
  postToolsResetHandler,
  postToolsShutdownHandler,
  getToolsUnknownSopClassAcceptedHandler,
  putToolsUnknownSopClassAcceptedHandler,
} from '../routes'

export const toolsHandler = new Hono()
  .get(
    '/tools',
    getToolsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/accepted-transfer-syntaxes',
    getToolsAcceptedTransferSyntaxesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/accepted-transfer-syntaxes',
    putToolsAcceptedTransferSyntaxesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/bulk-anonymize',
    postToolsBulkAnonymizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/bulk-content',
    postToolsBulkContentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/bulk-delete',
    postToolsBulkDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/bulk-modify',
    postToolsBulkModifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/create-archive',
    postToolsCreateArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/create-dicom',
    postToolsCreateDicomHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/create-media',
    postToolsCreateMediaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/create-media-extended',
    postToolsCreateMediaExtendedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/default-encoding',
    getToolsDefaultEncodingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/default-encoding',
    putToolsDefaultEncodingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/dicom-conformance',
    getToolsDicomConformanceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/dicom-echo',
    postToolsDicomEchoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/execute-script',
    postToolsExecuteScriptHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/find',
    postToolsFindHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/generate-uid',
    getToolsGenerateUidHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/invalidate-tags',
    postToolsInvalidateTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/log-level',
    getToolsLogLevelHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/log-level',
    putToolsLogLevelHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/log-level-dicom',
    getToolsLogLevelDicomHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/log-level-dicom',
    putToolsLogLevelDicomHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/log-level-generic',
    getToolsLogLevelGenericHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/log-level-generic',
    putToolsLogLevelGenericHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/log-level-http',
    getToolsLogLevelHttpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/log-level-http',
    putToolsLogLevelHttpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/log-level-jobs',
    getToolsLogLevelJobsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/log-level-jobs',
    putToolsLogLevelJobsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/log-level-lua',
    getToolsLogLevelLuaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/log-level-lua',
    putToolsLogLevelLuaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/log-level-plugins',
    getToolsLogLevelPluginsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/log-level-plugins',
    putToolsLogLevelPluginsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/log-level-sqlite',
    getToolsLogLevelSqliteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/log-level-sqlite',
    putToolsLogLevelSqliteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/lookup',
    postToolsLookupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/metrics',
    getToolsMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/metrics',
    putToolsMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/metrics-prometheus',
    getToolsMetricsPrometheusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/now',
    getToolsNowHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/now-local',
    getToolsNowLocalHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/reconstruct',
    postToolsReconstructHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/reset',
    postToolsResetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools/shutdown',
    postToolsShutdownHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/unknown-sop-class-accepted',
    getToolsUnknownSopClassAcceptedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/unknown-sop-class-accepted',
    putToolsUnknownSopClassAcceptedHandler(async (c) => { throw new Error('Not implemented') }),
  )
