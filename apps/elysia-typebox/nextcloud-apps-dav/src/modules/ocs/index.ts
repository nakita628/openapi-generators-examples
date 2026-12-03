import { Elysia, t } from 'elysia'
import {
  CurrentOutOfOfficeDataSchema,
  OCSMetaSchema,
  OutOfOfficeDataSchema,
  OutOfOfficeDataCommonSchema,
  PendingFederatedCalendarSchema,
  UpcomingEventSchema,
} from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({
    CurrentOutOfOfficeData: CurrentOutOfOfficeDataSchema,
    OCSMeta: OCSMetaSchema,
    OutOfOfficeData: OutOfOfficeDataSchema,
    OutOfOfficeDataCommon: OutOfOfficeDataCommonSchema,
    PendingFederatedCalendar: PendingFederatedCalendarSchema,
    UpcomingEvent: UpcomingEventSchema,
  })
  .post('/ocs/v2.php/apps/dav/api/v1/direct', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.directGetUrlHeaders,
    body: OcsModel.directGetUrlBody,
    response: {
      200: OcsModel.directGetUrlResponse200,
      400: OcsModel.directGetUrlResponse400,
      401: OcsModel.directGetUrlResponse401,
      403: OcsModel.directGetUrlResponse403,
      404: OcsModel.directGetUrlResponse404,
    },
    detail: {
      tags: ['direct'],
      summary: 'Get a direct link to a file',
      operationId: 'direct-get-url',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.federatedCalendarGetPendingHeaders,
    response: {
      200: OcsModel.federatedCalendarGetPendingResponse200,
      401: OcsModel.federatedCalendarGetPendingResponse401,
    },
    detail: {
      tags: ['federated_calendar'],
      summary: 'Get the pending federated calendar invitations of the current user',
      operationId: 'federated_calendar-get-pending',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/:id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.federatedCalendarAcceptParams,
      headers: OcsModel.federatedCalendarAcceptHeaders,
      response: {
        200: OcsModel.federatedCalendarAcceptResponse200,
        401: OcsModel.federatedCalendarAcceptResponse401,
        404: OcsModel.federatedCalendarAcceptResponse404,
      },
      detail: {
        tags: ['federated_calendar'],
        summary: 'Accept a pending federated calendar invitation',
        operationId: 'federated_calendar-accept',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/:id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.federatedCalendarDeclineParams,
      headers: OcsModel.federatedCalendarDeclineHeaders,
      response: {
        200: OcsModel.federatedCalendarDeclineResponse200,
        401: OcsModel.federatedCalendarDeclineResponse401,
        404: OcsModel.federatedCalendarDeclineResponse404,
      },
      detail: {
        tags: ['federated_calendar'],
        summary: 'Decline a pending federated calendar invitation',
        operationId: 'federated_calendar-decline',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/dav/api/v1/events/upcoming', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.upcomingEventsGetEventsQuery,
    headers: OcsModel.upcomingEventsGetEventsHeaders,
    response: {
      200: OcsModel.upcomingEventsGetEventsResponse200,
      401: OcsModel.upcomingEventsGetEventsResponse401,
    },
    detail: {
      tags: ['upcoming_events'],
      summary: 'Get information about upcoming events',
      operationId: 'upcoming_events-get-events',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId/now', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.outOfOfficeGetCurrentOutOfOfficeDataParams,
    headers: OcsModel.outOfOfficeGetCurrentOutOfOfficeDataHeaders,
    response: {
      200: OcsModel.outOfOfficeGetCurrentOutOfOfficeDataResponse200,
      401: OcsModel.outOfOfficeGetCurrentOutOfOfficeDataResponse401,
      404: OcsModel.outOfOfficeGetCurrentOutOfOfficeDataResponse404,
    },
    detail: {
      tags: ['out_of_office'],
      summary: 'Get the currently configured out-of-office data of a user',
      operationId: 'out_of_office-get-current-out-of-office-data',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.outOfOfficeGetOutOfOfficeParams,
    headers: OcsModel.outOfOfficeGetOutOfOfficeHeaders,
    response: {
      200: OcsModel.outOfOfficeGetOutOfOfficeResponse200,
      401: OcsModel.outOfOfficeGetOutOfOfficeResponse401,
      404: OcsModel.outOfOfficeGetOutOfOfficeResponse404,
    },
    detail: {
      tags: ['out_of_office'],
      summary: 'Get the configured out-of-office data of a user.',
      operationId: 'out_of_office-get-out-of-office',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.outOfOfficeSetOutOfOfficeParams,
    headers: OcsModel.outOfOfficeSetOutOfOfficeHeaders,
    body: OcsModel.outOfOfficeSetOutOfOfficeBody,
    response: {
      200: OcsModel.outOfOfficeSetOutOfOfficeResponse200,
      400: OcsModel.outOfOfficeSetOutOfOfficeResponse400,
      401: OcsModel.outOfOfficeSetOutOfOfficeResponse401,
      404: OcsModel.outOfOfficeSetOutOfOfficeResponse404,
    },
    detail: {
      tags: ['out_of_office'],
      summary: 'Set out-of-office absence',
      operationId: 'out_of_office-set-out-of-office',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.outOfOfficeClearOutOfOfficeParams,
    headers: OcsModel.outOfOfficeClearOutOfOfficeHeaders,
    response: {
      200: OcsModel.outOfOfficeClearOutOfOfficeResponse200,
      401: OcsModel.outOfOfficeClearOutOfOfficeResponse401,
    },
    detail: {
      tags: ['out_of_office'],
      summary: 'Clear the out-of-office',
      operationId: 'out_of_office-clear-out-of-office',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/calendar/export', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.calendarExportExportHeaders,
    body: OcsModel.calendarExportExportBody,
    response: {
      200: t.Void(),
      400: OcsModel.calendarExportExportResponse400,
      401: OcsModel.calendarExportExportResponse401,
    },
    detail: {
      tags: ['calendar_export'],
      summary: 'Export calendar data',
      operationId: 'calendar_export-export',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/calendar/import', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.calendarImportImportHeaders,
    body: OcsModel.calendarImportImportBody,
    response: {
      200: t.Void(),
      400: OcsModel.calendarImportImportResponse400,
      401: OcsModel.calendarImportImportResponse401,
    },
    detail: {
      tags: ['calendar_import'],
      summary: 'Import calendar data',
      operationId: 'calendar_import-import',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/contacts/import', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.contactsImportImportHeaders,
    body: OcsModel.contactsImportImportBody,
    response: {
      200: t.Void(),
      400: OcsModel.contactsImportImportResponse400,
      401: OcsModel.contactsImportImportResponse401,
    },
    detail: {
      tags: ['contacts_import'],
      summary: 'Import contacts data',
      operationId: 'contacts_import-import',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
