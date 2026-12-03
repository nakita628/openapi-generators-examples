import { Elysia, t } from 'elysia'
import {
  AclSchema,
  AclRuleSchema,
  CalendarSchema,
  ChannelSchema,
  ConferenceDataSchema,
  ConferenceParametersSchema,
  ConferenceParametersAddOnParametersSchema,
  ConferencePropertiesSchema,
  ConferenceRequestStatusSchema,
  ConferenceSolutionSchema,
  ConferenceSolutionKeySchema,
  CreateConferenceRequestSchema,
  EntryPointSchema,
  EventSchema,
  EventAttachmentSchema,
  EventAttendeeSchema,
  EventDateTimeSchema,
  EventFocusTimePropertiesSchema,
  EventOutOfOfficePropertiesSchema,
  EventReminderSchema,
  EventWorkingLocationPropertiesSchema,
  EventsSchema,
} from '../../components/schemas'
import { CalendarsModel } from './model'

export const calendars = new Elysia()
  .model({
    Acl: AclSchema,
    AclRule: AclRuleSchema,
    Calendar: CalendarSchema,
    Channel: ChannelSchema,
    ConferenceData: ConferenceDataSchema,
    ConferenceParameters: ConferenceParametersSchema,
    ConferenceParametersAddOnParameters: ConferenceParametersAddOnParametersSchema,
    ConferenceProperties: ConferencePropertiesSchema,
    ConferenceRequestStatus: ConferenceRequestStatusSchema,
    ConferenceSolution: ConferenceSolutionSchema,
    ConferenceSolutionKey: ConferenceSolutionKeySchema,
    CreateConferenceRequest: CreateConferenceRequestSchema,
    EntryPoint: EntryPointSchema,
    Event: EventSchema,
    EventAttachment: EventAttachmentSchema,
    EventAttendee: EventAttendeeSchema,
    EventDateTime: EventDateTimeSchema,
    EventFocusTimeProperties: EventFocusTimePropertiesSchema,
    EventOutOfOfficeProperties: EventOutOfOfficePropertiesSchema,
    EventReminder: EventReminderSchema,
    EventWorkingLocationProperties: EventWorkingLocationPropertiesSchema,
    Events: EventsSchema,
  })
  .post('/calendars', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CalendarsModel.calendarCalendarsInsertQuery,
    body: 'Calendar',
    response: { 200: 'Calendar' },
    detail: {
      tags: ['calendars'],
      description: 'Creates a secondary calendar.',
      operationId: 'calendar.calendars.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .get('/calendars/:calendarId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarCalendarsGetParams,
    query: CalendarsModel.calendarCalendarsGetQuery,
    response: { 200: 'Calendar' },
    detail: {
      tags: ['calendars'],
      description: 'Returns metadata for a calendar.',
      operationId: 'calendar.calendars.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
    },
  })
  .put('/calendars/:calendarId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarCalendarsUpdateParams,
    query: CalendarsModel.calendarCalendarsUpdateQuery,
    body: 'Calendar',
    response: { 200: 'Calendar' },
    detail: {
      tags: ['calendars'],
      description: 'Updates metadata for a calendar.',
      operationId: 'calendar.calendars.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .delete('/calendars/:calendarId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarCalendarsDeleteParams,
    query: CalendarsModel.calendarCalendarsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['calendars'],
      description:
        'Deletes a secondary calendar. Use calendars.clear for clearing all events on primary calendars.',
      operationId: 'calendar.calendars.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .patch('/calendars/:calendarId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarCalendarsPatchParams,
    query: CalendarsModel.calendarCalendarsPatchQuery,
    body: 'Calendar',
    response: { 200: 'Calendar' },
    detail: {
      tags: ['calendars'],
      description: 'Updates metadata for a calendar. This method supports patch semantics.',
      operationId: 'calendar.calendars.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .get('/calendars/:calendarId/acl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarAclListParams,
    query: CalendarsModel.calendarAclListQuery,
    response: { 200: 'Acl' },
    detail: {
      tags: ['acl'],
      description: 'Returns the rules in the access control list for the calendar.',
      operationId: 'calendar.acl.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .post('/calendars/:calendarId/acl', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarAclInsertParams,
    query: CalendarsModel.calendarAclInsertQuery,
    body: 'AclRule',
    response: { 200: 'AclRule' },
    detail: {
      tags: ['acl'],
      description: 'Creates an access control rule.',
      operationId: 'calendar.acl.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .post('/calendars/:calendarId/acl/watch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarAclWatchParams,
    query: CalendarsModel.calendarAclWatchQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['acl'],
      description: 'Watch for changes to ACL resources.',
      operationId: 'calendar.acl.watch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .get('/calendars/:calendarId/acl/:ruleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarAclGetParams,
    query: CalendarsModel.calendarAclGetQuery,
    response: { 200: 'AclRule' },
    detail: {
      tags: ['acl'],
      description: 'Returns an access control rule.',
      operationId: 'calendar.acl.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
    },
  })
  .put('/calendars/:calendarId/acl/:ruleId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarAclUpdateParams,
    query: CalendarsModel.calendarAclUpdateQuery,
    body: 'AclRule',
    response: { 200: 'AclRule' },
    detail: {
      tags: ['acl'],
      description: 'Updates an access control rule.',
      operationId: 'calendar.acl.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .delete('/calendars/:calendarId/acl/:ruleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarAclDeleteParams,
    query: CalendarsModel.calendarAclDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['acl'],
      description: 'Deletes an access control rule.',
      operationId: 'calendar.acl.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .patch('/calendars/:calendarId/acl/:ruleId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarAclPatchParams,
    query: CalendarsModel.calendarAclPatchQuery,
    body: 'AclRule',
    response: { 200: 'AclRule' },
    detail: {
      tags: ['acl'],
      description: 'Updates an access control rule. This method supports patch semantics.',
      operationId: 'calendar.acl.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .post('/calendars/:calendarId/clear', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarCalendarsClearParams,
    query: CalendarsModel.calendarCalendarsClearQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['calendars'],
      description:
        'Clears a primary calendar. This operation deletes all events associated with the primary calendar of an account.',
      operationId: 'calendar.calendars.clear',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .get('/calendars/:calendarId/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarEventsListParams,
    query: CalendarsModel.calendarEventsListQuery,
    response: { 200: 'Events' },
    detail: {
      tags: ['events'],
      description: 'Returns events on the specified calendar.',
      operationId: 'calendar.events.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
    },
  })
  .post('/calendars/:calendarId/events', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarEventsInsertParams,
    query: CalendarsModel.calendarEventsInsertQuery,
    body: 'Event',
    response: { 200: 'Event' },
    detail: {
      tags: ['events'],
      description: 'Creates an event.',
      operationId: 'calendar.events.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
    },
  })
  .post('/calendars/:calendarId/events/import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarEventsImportParams,
    query: CalendarsModel.calendarEventsImportQuery,
    body: 'Event',
    response: { 200: 'Event' },
    detail: {
      tags: ['events'],
      description:
        'Imports an event. This operation is used to add a private copy of an existing event to a calendar.',
      operationId: 'calendar.events.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
    },
  })
  .post('/calendars/:calendarId/events/quickAdd', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarEventsQuickAddParams,
    query: CalendarsModel.calendarEventsQuickAddQuery,
    response: { 200: 'Event' },
    detail: {
      tags: ['events'],
      description: 'Creates an event based on a simple text string.',
      operationId: 'calendar.events.quickAdd',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
    },
  })
  .post('/calendars/:calendarId/events/watch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarEventsWatchParams,
    query: CalendarsModel.calendarEventsWatchQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['events'],
      description: 'Watch for changes to Events resources.',
      operationId: 'calendar.events.watch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
    },
  })
  .get('/calendars/:calendarId/events/:eventId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarEventsGetParams,
    query: CalendarsModel.calendarEventsGetQuery,
    response: { 200: 'Event' },
    detail: {
      tags: ['events'],
      description:
        'Returns an event based on its Google Calendar ID. To retrieve an event using its iCalendar ID, call the events.list method using the iCalUID parameter.',
      operationId: 'calendar.events.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
    },
  })
  .put('/calendars/:calendarId/events/:eventId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarEventsUpdateParams,
    query: CalendarsModel.calendarEventsUpdateQuery,
    body: 'Event',
    response: { 200: 'Event' },
    detail: {
      tags: ['events'],
      description: 'Updates an event.',
      operationId: 'calendar.events.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
    },
  })
  .delete('/calendars/:calendarId/events/:eventId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarEventsDeleteParams,
    query: CalendarsModel.calendarEventsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['events'],
      description: 'Deletes an event.',
      operationId: 'calendar.events.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
    },
  })
  .patch('/calendars/:calendarId/events/:eventId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarEventsPatchParams,
    query: CalendarsModel.calendarEventsPatchQuery,
    body: 'Event',
    response: { 200: 'Event' },
    detail: {
      tags: ['events'],
      description: 'Updates an event. This method supports patch semantics.',
      operationId: 'calendar.events.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
    },
  })
  .get('/calendars/:calendarId/events/:eventId/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarEventsInstancesParams,
    query: CalendarsModel.calendarEventsInstancesQuery,
    response: { 200: 'Events' },
    detail: {
      tags: ['events'],
      description: 'Returns instances of the specified recurring event.',
      operationId: 'calendar.events.instances',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
    },
  })
  .post('/calendars/:calendarId/events/:eventId/move', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CalendarsModel.calendarEventsMoveParams,
    query: CalendarsModel.calendarEventsMoveQuery,
    response: { 200: 'Event' },
    detail: {
      tags: ['events'],
      description:
        "Moves an event to another calendar, i.e. changes an event's organizer. Note that only default events can be moved; outOfOffice, focusTime and workingLocation events cannot be moved.",
      operationId: 'calendar.events.move',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
    },
  })
