import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  DistributionLevelIdSchema,
  EventIdSchema,
  EventReportSchema,
  EventReportIdSchema,
  EventReportNameSchema,
  EventReportNoIdSchema,
  EventReportValueSchema,
  NullableTimestampSchema,
  SharingGroupIdSchema,
  SharingGroupIntIdSchema,
  SharingGroupUuidIdSchema,
  SoftDeletedFlagSchema,
  UUIDSchema,
  UnauthorizedApiErrorSchema,
} from '../../components/schemas'
import { EventreportsModel } from './model'

export const eventreports = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    DistributionLevelId: DistributionLevelIdSchema,
    EventId: EventIdSchema,
    EventReport: EventReportSchema,
    EventReportId: EventReportIdSchema,
    EventReportName: EventReportNameSchema,
    EventReportNoId: EventReportNoIdSchema,
    EventReportValue: EventReportValueSchema,
    NullableTimestamp: NullableTimestampSchema,
    SharingGroupId: SharingGroupIdSchema,
    SharingGroupIntId: SharingGroupIntIdSchema,
    SharingGroupUuidId: SharingGroupUuidIdSchema,
    SoftDeletedFlag: SoftDeletedFlagSchema,
    UUID: UUIDSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
  })
  .get('/eventReports/view/:eventReportId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventreportsModel.viewEventReportParams,
    response: {
      200: EventreportsModel.viewEventReportResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Event Report'],
      summary: 'Get event report by ID',
      operationId: 'viewEventReport',
    },
  })
  .post('/eventReports/add/:eventId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventreportsModel.addEventReportParams,
    body: 'EventReportNoId',
    response: {
      200: EventreportsModel.addEventReportResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Event Report'], summary: 'Add Event Report', operationId: 'addEventReport' },
  })
  .post('/eventReports/edit/:eventReportId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventreportsModel.editEventReportParams,
    response: {
      200: EventreportsModel.editEventReportResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Event Report'],
      summary: 'Edit Event Report',
      operationId: 'editEventReport',
    },
  })
  .post('/eventReports/delete/:eventReportId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventreportsModel.deleteEventReportParams,
    response: {
      200: EventreportsModel.deleteEventReportResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Event Report'],
      summary: 'Delete Event Report',
      operationId: 'deleteEventReport',
    },
  })
  .post('/eventReports/delete/:eventReportId/:hardDelete', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventreportsModel.hardDeleteEventReportParams,
    response: {
      200: EventreportsModel.hardDeleteEventReportResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Event Report'],
      summary: 'Hard Delete Event Report',
      operationId: 'hardDeleteEventReport',
    },
  })
  .post('/eventReports/restore/:eventReportId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventreportsModel.restoreEventReportParams,
    response: {
      200: EventreportsModel.restoreEventReportResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Event Report'],
      summary: 'Restore Event Report',
      operationId: 'restoreEventReport',
    },
  })
  .get('/eventReports/index', () => { throw new Error('Not implemented') }, {
    response: {
      200: EventreportsModel.indexEventReportResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Event Report'],
      summary: 'Get event reports',
      operationId: 'indexEventReport',
    },
  })
  .post('/eventReports/importReportFromUrl/:eventId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventreportsModel.importFromURLEventReportParams,
    body: EventreportsModel.importFromURLEventReportBody,
    response: {
      200: EventreportsModel.importFromURLEventReportResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Event Report'],
      summary: 'Import Report From URL',
      operationId: 'importFromURLEventReport',
    },
  })
