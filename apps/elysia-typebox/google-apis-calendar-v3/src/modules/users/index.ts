import { Elysia, t } from 'elysia'
import {
  CalendarListSchema,
  CalendarListEntrySchema,
  CalendarNotificationSchema,
  ChannelSchema,
  ConferencePropertiesSchema,
  EventReminderSchema,
  SettingSchema,
  SettingsSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    CalendarList: CalendarListSchema,
    CalendarListEntry: CalendarListEntrySchema,
    CalendarNotification: CalendarNotificationSchema,
    Channel: ChannelSchema,
    ConferenceProperties: ConferencePropertiesSchema,
    EventReminder: EventReminderSchema,
    Setting: SettingSchema,
    Settings: SettingsSchema,
  })
  .get('/users/me/calendarList', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.calendarCalendarListListQuery,
    response: { 200: 'CalendarList' },
    detail: {
      tags: ['calendarList'],
      description: "Returns the calendars on the user's calendar list.",
      operationId: 'calendar.calendarList.list',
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
  .post('/users/me/calendarList', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersModel.calendarCalendarListInsertQuery,
    body: 'CalendarListEntry',
    response: { 200: 'CalendarListEntry' },
    detail: {
      tags: ['calendarList'],
      description: "Inserts an existing calendar into the user's calendar list.",
      operationId: 'calendar.calendarList.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .post('/users/me/calendarList/watch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersModel.calendarCalendarListWatchQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['calendarList'],
      description: 'Watch for changes to CalendarList resources.',
      operationId: 'calendar.calendarList.watch',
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
  .get('/users/me/calendarList/:calendarId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.calendarCalendarListGetParams,
    query: UsersModel.calendarCalendarListGetQuery,
    response: { 200: 'CalendarListEntry' },
    detail: {
      tags: ['calendarList'],
      description: "Returns a calendar from the user's calendar list.",
      operationId: 'calendar.calendarList.get',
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
  .put('/users/me/calendarList/:calendarId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.calendarCalendarListUpdateParams,
    query: UsersModel.calendarCalendarListUpdateQuery,
    body: 'CalendarListEntry',
    response: { 200: 'CalendarListEntry' },
    detail: {
      tags: ['calendarList'],
      description: "Updates an existing calendar on the user's calendar list.",
      operationId: 'calendar.calendarList.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .delete('/users/me/calendarList/:calendarId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.calendarCalendarListDeleteParams,
    query: UsersModel.calendarCalendarListDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['calendarList'],
      description: "Removes a calendar from the user's calendar list.",
      operationId: 'calendar.calendarList.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .patch('/users/me/calendarList/:calendarId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.calendarCalendarListPatchParams,
    query: UsersModel.calendarCalendarListPatchQuery,
    body: 'CalendarListEntry',
    response: { 200: 'CalendarListEntry' },
    detail: {
      tags: ['calendarList'],
      description:
        "Updates an existing calendar on the user's calendar list. This method supports patch semantics.",
      operationId: 'calendar.calendarList.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
    },
  })
  .get('/users/me/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.calendarSettingsListQuery,
    response: { 200: 'Settings' },
    detail: {
      tags: ['settings'],
      description: 'Returns all user settings for the authenticated user.',
      operationId: 'calendar.settings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
        },
      ],
    },
  })
  .post('/users/me/settings/watch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersModel.calendarSettingsWatchQuery,
    body: 'Channel',
    response: { 200: 'Channel' },
    detail: {
      tags: ['settings'],
      description: 'Watch for changes to Settings resources.',
      operationId: 'calendar.settings.watch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
        },
      ],
    },
  })
  .get('/users/me/settings/:setting', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.calendarSettingsGetParams,
    query: UsersModel.calendarSettingsGetQuery,
    response: { 200: 'Setting' },
    detail: {
      tags: ['settings'],
      description: 'Returns a single user setting.',
      operationId: 'calendar.settings.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
        },
      ],
    },
  })
