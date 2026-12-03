import { Elysia, t } from 'elysia'
import { ToolsModel } from './model'

export const tools = new Elysia()
  .get('/tools', () => { throw new Error('Not implemented') }, {
    response: { 200: ToolsModel.getToolsResponse200 },
    detail: {
      tags: ['Other'],
      summary: 'List operations',
      description: 'List the available operations under URI `/tools/`',
      operationId: 'getTools',
    },
  })
  .get('/tools/accepted-transfer-syntaxes', () => { throw new Error('Not implemented') }, {
    response: { 200: ToolsModel.getToolsAcceptedTransferSyntaxesResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Get accepted transfer syntaxes',
      description:
        'Get the list of UIDs of the DICOM transfer syntaxes that are accepted by Orthanc C-STORE SCP. This corresponds to the configuration options `AcceptedTransferSyntaxes` and `XXXTransferSyntaxAccepted`.',
      operationId: 'getToolsAcceptedTransferSyntaxes',
    },
  })
  .put('/tools/accepted-transfer-syntaxes', ({ body }) => { throw new Error('Not implemented') }, {
    body: ToolsModel.putToolsAcceptedTransferSyntaxesBody,
    response: { 200: ToolsModel.putToolsAcceptedTransferSyntaxesResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Set accepted transfer syntaxes',
      description: 'Set the DICOM transfer syntaxes that accepted by Orthanc C-STORE SCP',
      operationId: 'putToolsAcceptedTransferSyntaxes',
    },
  })
  .post('/tools/bulk-anonymize', ({ body }) => { throw new Error('Not implemented') }, {
    body: ToolsModel.postToolsBulkAnonymizeBody,
    response: { 200: ToolsModel.postToolsBulkAnonymizeResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Anonymize a set of resources',
      description:
        'Start a job that will anonymize all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field.',
      operationId: 'postToolsBulkAnonymize',
    },
  })
  .post('/tools/bulk-content', ({ body }) => { throw new Error('Not implemented') }, {
    body: ToolsModel.postToolsBulkContentBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Describe a set of resources',
      description:
        'Get the content all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field, in one single call.',
      operationId: 'postToolsBulkContent',
    },
  })
  .post('/tools/bulk-delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: ToolsModel.postToolsBulkDeleteBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Delete a set of resources',
      description:
        'Delete all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field.',
      operationId: 'postToolsBulkDelete',
    },
  })
  .post('/tools/bulk-modify', ({ body }) => { throw new Error('Not implemented') }, {
    body: ToolsModel.postToolsBulkModifyBody,
    response: { 200: ToolsModel.postToolsBulkModifyResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Modify a set of resources',
      description:
        'Start a job that will modify all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field.',
      operationId: 'postToolsBulkModify',
    },
  })
  .post('/tools/create-archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: ToolsModel.postToolsCreateArchiveBody,
    response: { 200: ToolsModel.postToolsCreateArchiveResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Create ZIP archive',
      description:
        'Create a ZIP archive containing the DICOM resources (patients, studies, series, or instances) whose Orthanc identifiers are provided in the body',
      operationId: 'postToolsCreateArchive',
    },
  })
  .post('/tools/create-dicom', ({ body }) => { throw new Error('Not implemented') }, {
    body: ToolsModel.postToolsCreateDicomBody,
    response: { 200: ToolsModel.postToolsCreateDicomResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Create one DICOM instance',
      description: 'Create one DICOM instance, and store it into Orthanc',
      operationId: 'postToolsCreateDicom',
    },
  })
  .post('/tools/create-media', ({ body }) => { throw new Error('Not implemented') }, {
    body: ToolsModel.postToolsCreateMediaBody,
    response: { 200: ToolsModel.postToolsCreateMediaResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Create DICOMDIR media',
      description:
        'Create a DICOMDIR media containing the DICOM resources (patients, studies, series, or instances) whose Orthanc identifiers are provided in the body',
      operationId: 'postToolsCreateMedia',
    },
  })
  .post('/tools/create-media-extended', ({ body }) => { throw new Error('Not implemented') }, {
    body: ToolsModel.postToolsCreateMediaExtendedBody,
    response: { 200: ToolsModel.postToolsCreateMediaExtendedResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Create DICOMDIR media',
      description:
        'Create a DICOMDIR media containing the DICOM resources (patients, studies, series, or instances) whose Orthanc identifiers are provided in the body',
      operationId: 'postToolsCreateMediaExtended',
    },
  })
  .get('/tools/default-encoding', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Get default encoding',
      description:
        'Get the default encoding that is used by Orthanc if parsing a DICOM instance without the `SpecificCharacterEncoding` tag, or during C-FIND. This corresponds to the configuration option `DefaultEncoding`.',
      operationId: 'getToolsDefaultEncoding',
    },
  })
  .put('/tools/default-encoding', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Set default encoding',
      description:
        'Change the default encoding that is used by Orthanc if parsing a DICOM instance without the `SpecificCharacterEncoding` tag, or during C-FIND. This corresponds to the configuration option `DefaultEncoding`.',
      operationId: 'putToolsDefaultEncoding',
    },
  })
  .get('/tools/dicom-conformance', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Get DICOM conformance',
      description: 'Get the DICOM conformance statement of Orthanc',
      operationId: 'getToolsDicomConformance',
    },
  })
  .post('/tools/dicom-echo', ({ body }) => { throw new Error('Not implemented') }, {
    body: ToolsModel.postToolsDicomEchoBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Trigger C-ECHO SCU',
      description:
        'Trigger C-ECHO SCU command against a DICOM modality described in the POST body, without having to register the modality in some `/modalities/{id}` (new in Orthanc 1.8.1)',
      operationId: 'postToolsDicomEcho',
    },
  })
  .post('/tools/execute-script', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Execute Lua script',
      description:
        'Execute the provided Lua script by the Orthanc server. This is very insecure for Orthanc servers that are remotely accessible, cf. configuration option `ExecuteLuaEnabled`',
      operationId: 'postToolsExecuteScript',
    },
  })
  .post('/tools/find', ({ body }) => { throw new Error('Not implemented') }, {
    body: ToolsModel.postToolsFindBody,
    response: { 200: ToolsModel.postToolsFindResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Look for local resources',
      description:
        'This URI can be used to perform a search on the content of the local Orthanc server, in a way that is similar to querying remote DICOM modalities using C-FIND SCU: https://book.orthanc-server.com/users/rest.html#performing-finds-within-orthanc',
      operationId: 'postToolsFind',
    },
  })
  .get('/tools/generate-uid', ({ query }) => { throw new Error('Not implemented') }, {
    query: ToolsModel.getToolsGenerateUidQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Generate an identifier',
      description: 'Generate a random DICOM identifier',
      operationId: 'getToolsGenerateUid',
    },
  })
  .post('/tools/invalidate-tags', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Invalidate DICOM-as-JSON summaries',
      description:
        'Remove all the attachments of the type "DICOM-as-JSON" that are associated will all the DICOM instances stored in Orthanc. These summaries will be automatically re-created on the next access. This is notably useful after changes to the `Dictionary` configuration option. https://book.orthanc-server.com/faq/orthanc-storage.html#storage-area',
      operationId: 'postToolsInvalidateTags',
    },
  })
  .get('/tools/log-level', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Get main log level',
      description: 'Get the main log level of Orthanc',
      operationId: 'getToolsLogLevel',
    },
  })
  .put('/tools/log-level', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Set main log level',
      description: 'Set the main log level of Orthanc',
      operationId: 'putToolsLogLevel',
    },
  })
  .get('/tools/log-level-dicom', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Get log level for `dicom`',
      description: 'Get the log level of the log category `dicom`',
      operationId: 'getToolsLogLevelDicom',
    },
  })
  .put('/tools/log-level-dicom', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Set log level for `dicom`',
      description: 'Set the log level of the log category `dicom`',
      operationId: 'putToolsLogLevelDicom',
    },
  })
  .get('/tools/log-level-generic', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Get log level for `generic`',
      description: 'Get the log level of the log category `generic`',
      operationId: 'getToolsLogLevelGeneric',
    },
  })
  .put('/tools/log-level-generic', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Set log level for `generic`',
      description: 'Set the log level of the log category `generic`',
      operationId: 'putToolsLogLevelGeneric',
    },
  })
  .get('/tools/log-level-http', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Get log level for `http`',
      description: 'Get the log level of the log category `http`',
      operationId: 'getToolsLogLevelHttp',
    },
  })
  .put('/tools/log-level-http', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Set log level for `http`',
      description: 'Set the log level of the log category `http`',
      operationId: 'putToolsLogLevelHttp',
    },
  })
  .get('/tools/log-level-jobs', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Get log level for `jobs`',
      description: 'Get the log level of the log category `jobs`',
      operationId: 'getToolsLogLevelJobs',
    },
  })
  .put('/tools/log-level-jobs', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Set log level for `jobs`',
      description: 'Set the log level of the log category `jobs`',
      operationId: 'putToolsLogLevelJobs',
    },
  })
  .get('/tools/log-level-lua', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Get log level for `lua`',
      description: 'Get the log level of the log category `lua`',
      operationId: 'getToolsLogLevelLua',
    },
  })
  .put('/tools/log-level-lua', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Set log level for `lua`',
      description: 'Set the log level of the log category `lua`',
      operationId: 'putToolsLogLevelLua',
    },
  })
  .get('/tools/log-level-plugins', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Get log level for `plugins`',
      description: 'Get the log level of the log category `plugins`',
      operationId: 'getToolsLogLevelPlugins',
    },
  })
  .put('/tools/log-level-plugins', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Set log level for `plugins`',
      description: 'Set the log level of the log category `plugins`',
      operationId: 'putToolsLogLevelPlugins',
    },
  })
  .get('/tools/log-level-sqlite', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Get log level for `sqlite`',
      description: 'Get the log level of the log category `sqlite`',
      operationId: 'getToolsLogLevelSqlite',
    },
  })
  .put('/tools/log-level-sqlite', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Set log level for `sqlite`',
      description: 'Set the log level of the log category `sqlite`',
      operationId: 'putToolsLogLevelSqlite',
    },
  })
  .post('/tools/lookup', () => { throw new Error('Not implemented') }, {
    response: { 200: ToolsModel.postToolsLookupResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Look for DICOM identifiers',
      description:
        'This URI can be used to convert one DICOM identifier to a list of matching Orthanc resources',
      operationId: 'postToolsLookup',
    },
  })
  .get('/tools/metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Are metrics collected?',
      description:
        'Returns a Boolean specifying whether Prometheus metrics are collected and exposed at `/tools/metrics-prometheus`',
      operationId: 'getToolsMetrics',
    },
  })
  .put('/tools/metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Enable collection of metrics',
      description:
        'Enable or disable the collection and publication of metrics at `/tools/metrics-prometheus`',
      operationId: 'putToolsMetrics',
    },
  })
  .get('/tools/metrics-prometheus', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Get usage metrics',
      description:
        'Get usage metrics of Orthanc in the Prometheus file format (OpenMetrics): https://book.orthanc-server.com/users/advanced-rest.html#instrumentation-with-prometheus',
      operationId: 'getToolsMetricsPrometheus',
    },
  })
  .get('/tools/now', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Get UTC time',
      description: 'Get UTC time',
      operationId: 'getToolsNow',
    },
  })
  .get('/tools/now-local', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Get local time',
      description: 'Get local time',
      operationId: 'getToolsNowLocal',
    },
  })
  .post('/tools/reconstruct', ({ body }) => { throw new Error('Not implemented') }, {
    body: ToolsModel.postToolsReconstructBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Reconstruct all the index',
      description:
        'Reconstruct the index of all the tags of all the DICOM instances that are stored in Orthanc. This is notably useful after the deletion of resources whose children resources have inconsistent values with their sibling resources. Beware that this is a highly time-consuming operation, as all the DICOM instances will be parsed again, and as all the Orthanc index will be regenerated. If you have a large database to process, it is advised to use the Housekeeper plugin to perform this action resource by resource',
      operationId: 'postToolsReconstruct',
    },
  })
  .post('/tools/reset', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Restart Orthanc',
      description: 'Restart Orthanc',
      operationId: 'postToolsReset',
    },
  })
  .post('/tools/shutdown', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Shutdown Orthanc',
      description: 'Shutdown Orthanc',
      operationId: 'postToolsShutdown',
    },
  })
  .get('/tools/unknown-sop-class-accepted', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Is unknown SOP class accepted?',
      description:
        'Shall Orthanc C-STORE SCP accept DICOM instances with an unknown SOP class UID?',
      operationId: 'getToolsUnknownSopClassAccepted',
    },
  })
  .put('/tools/unknown-sop-class-accepted', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Set unknown SOP class accepted',
      description:
        'Set whether Orthanc C-STORE SCP should accept DICOM instances with an unknown SOP class UID',
      operationId: 'putToolsUnknownSopClassAccepted',
    },
  })
