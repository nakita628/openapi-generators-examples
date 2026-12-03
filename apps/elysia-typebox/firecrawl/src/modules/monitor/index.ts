import { Elysia, t } from 'elysia'
import {
  AuditMetadataSchema,
  FormatsSchema,
  MonitorSchema,
  MonitorCheckSchema,
  MonitorCheckDetailResponseSchema,
  MonitorCheckListResponseSchema,
  MonitorCheckPageSchema,
  MonitorCreateRequestSchema,
  MonitorListResponseSchema,
  MonitorNotificationSchema,
  MonitorPageJudgmentSchema,
  MonitorResponseSchema,
  MonitorRunResponseSchema,
  MonitorScheduleSchema,
  MonitorSummarySchema,
  MonitorTargetSchema,
  MonitorUpdateRequestSchema,
  MonitorWebhookSchema,
  RedactPIIEntitySchema,
  RedactPIIOptionsSchema,
  ScrapeOptionsSchema,
  SuccessResponseSchema,
  ThreatProtectionOverrideSchema,
} from '../../components/schemas'
import { MonitorModel } from './model'

export const monitor = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    Formats: FormatsSchema,
    Monitor: MonitorSchema,
    MonitorCheck: MonitorCheckSchema,
    MonitorCheckDetailResponse: MonitorCheckDetailResponseSchema,
    MonitorCheckListResponse: MonitorCheckListResponseSchema,
    MonitorCheckPage: MonitorCheckPageSchema,
    MonitorCreateRequest: MonitorCreateRequestSchema,
    MonitorListResponse: MonitorListResponseSchema,
    MonitorNotification: MonitorNotificationSchema,
    MonitorPageJudgment: MonitorPageJudgmentSchema,
    MonitorResponse: MonitorResponseSchema,
    MonitorRunResponse: MonitorRunResponseSchema,
    MonitorSchedule: MonitorScheduleSchema,
    MonitorSummary: MonitorSummarySchema,
    MonitorTarget: MonitorTargetSchema,
    MonitorUpdateRequest: MonitorUpdateRequestSchema,
    MonitorWebhook: MonitorWebhookSchema,
    RedactPIIEntity: RedactPIIEntitySchema,
    RedactPIIOptions: RedactPIIOptionsSchema,
    ScrapeOptions: ScrapeOptionsSchema,
    SuccessResponse: SuccessResponseSchema,
    ThreatProtectionOverride: ThreatProtectionOverrideSchema,
  })
  .get('/monitor', ({ query }) => { throw new Error('Not implemented') }, {
    query: MonitorModel.listMonitorsQuery,
    response: { 200: 'MonitorListResponse' },
    detail: {
      tags: ['Monitoring'],
      summary: 'List monitors',
      operationId: 'listMonitors',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/monitor', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MonitorCreateRequest',
    response: { 200: 'MonitorResponse', 400: t.Void() },
    detail: {
      tags: ['Monitoring'],
      summary: 'Create a monitor',
      operationId: 'createMonitor',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/monitor/:monitorId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MonitorModel.getMonitorParams,
    response: { 200: 'MonitorResponse', 404: t.Void() },
    detail: {
      tags: ['Monitoring'],
      summary: 'Get a monitor',
      operationId: 'getMonitor',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/monitor/:monitorId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MonitorModel.deleteMonitorParams,
    response: { 200: 'SuccessResponse', 404: t.Void() },
    detail: {
      tags: ['Monitoring'],
      summary: 'Delete a monitor',
      operationId: 'deleteMonitor',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/monitor/:monitorId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MonitorModel.updateMonitorParams,
    body: 'MonitorUpdateRequest',
    response: { 200: 'MonitorResponse', 404: t.Void() },
    detail: {
      tags: ['Monitoring'],
      summary: 'Update a monitor',
      operationId: 'updateMonitor',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/monitor/:monitorId/run', ({ params }) => { throw new Error('Not implemented') }, {
    params: MonitorModel.runMonitorParams,
    response: { 200: 'MonitorRunResponse', 409: t.Void() },
    detail: {
      tags: ['Monitoring'],
      summary: 'Run a monitor',
      operationId: 'runMonitor',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/monitor/:monitorId/checks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MonitorModel.listMonitorChecksParams,
    query: MonitorModel.listMonitorChecksQuery,
    response: { 200: 'MonitorCheckListResponse' },
    detail: {
      tags: ['Monitoring'],
      summary: 'List monitor checks',
      operationId: 'listMonitorChecks',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/monitor/:monitorId/checks/:checkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MonitorModel.getMonitorCheckParams,
    query: MonitorModel.getMonitorCheckQuery,
    response: { 200: 'MonitorCheckDetailResponse', 404: t.Void() },
    detail: {
      tags: ['Monitoring'],
      summary: 'Get a monitor check',
      operationId: 'getMonitorCheck',
      security: [{ bearerAuth: [] }],
    },
  })
