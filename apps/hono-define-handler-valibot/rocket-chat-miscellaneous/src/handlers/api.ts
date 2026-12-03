import { Hono } from 'hono'
import {
  getApiV1EmailInboxListHandler,
  postApiV1EmailInboxHandler,
  getApiV1EmailInboxIdHandler,
  deleteApiV1EmailInboxIdHandler,
  getApiV1EmailInboxSearchHandler,
  postApiV1EmailInboxSendTestIdHandler,
  getApiV1ShieldSvgHandler,
  getApiV1SpotlightHandler,
  getApiV1SmtpCheckHandler,
  postApiV1FingerprintHandler,
  getApiV1LicensesInfoHandler,
  postApiV1LicensesAddHandler,
  postApiV1LicensesValidateHandler,
  getApiV1LicensesMaxActiveUsersHandler,
  getApiV1CommandsGetHandler,
  getApiV1CommandsListHandler,
  getApiV1CommandsPreviewHandler,
  postApiV1CommandsPreviewHandler,
  postApiV1CommandsRunHandler,
  postApiV1MailerHandler,
  postApiV1MailerUnsubscribeHandler,
  getApiV1CalendarEventsListHandler,
  getApiV1CalendarEventsInfoHandler,
  postApiV1CalendarEventsCreateHandler,
  postApiV1CalendarEventsUpdateHandler,
  postApiV1CalendarEventsDeleteHandler,
  postApiV1CalendarEventsImportHandler,
  postApiV1ExchangeTestConnectionHandler,
  postApiV1ExchangeSyncMyCalendarHandler,
  postApiV1ExchangeSyncMyContactsHandler,
  getApiV1ContactsListHandler,
  getApiV1ContactsInfoHandler,
  postApiV1ContactsCreateHandler,
  postApiV1ContactsUpdateHandler,
  postApiV1ContactsDeleteHandler,
  postApiV1ContactsFavoriteHandler,
  postApiAppsPublicAppIdIncomingHandler,
  postApiV1VideoConferenceJitsiUpdateTimeoutHandler,
  postApiAppsPublicAppIdTemplateMessageHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/email-inbox.list',
    getApiV1EmailInboxListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/email-inbox',
    postApiV1EmailInboxHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/email-inbox/:_id',
    getApiV1EmailInboxIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/email-inbox/:_id',
    deleteApiV1EmailInboxIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/email-inbox.search',
    getApiV1EmailInboxSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/email-inbox.send-test/:_id',
    postApiV1EmailInboxSendTestIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/shield.svg',
    getApiV1ShieldSvgHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/spotlight',
    getApiV1SpotlightHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/smtp.check',
    getApiV1SmtpCheckHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/fingerprint',
    postApiV1FingerprintHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/licenses.info',
    getApiV1LicensesInfoHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/licenses.add',
    postApiV1LicensesAddHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/licenses.validate',
    postApiV1LicensesValidateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/licenses.maxActiveUsers',
    getApiV1LicensesMaxActiveUsersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/commands.get',
    getApiV1CommandsGetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/commands.list',
    getApiV1CommandsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/commands.preview',
    getApiV1CommandsPreviewHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/commands.preview',
    postApiV1CommandsPreviewHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/commands.run',
    postApiV1CommandsRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/mailer',
    postApiV1MailerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/mailer.unsubscribe',
    postApiV1MailerUnsubscribeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/calendar-events.list',
    getApiV1CalendarEventsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/calendar-events.info',
    getApiV1CalendarEventsInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/calendar-events.create',
    postApiV1CalendarEventsCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/calendar-events.update',
    postApiV1CalendarEventsUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/calendar-events.delete',
    postApiV1CalendarEventsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/calendar-events.import',
    postApiV1CalendarEventsImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/exchange.testConnection',
    postApiV1ExchangeTestConnectionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/exchange.syncMyCalendar',
    postApiV1ExchangeSyncMyCalendarHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/exchange.syncMyContacts',
    postApiV1ExchangeSyncMyContactsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/contacts.list',
    getApiV1ContactsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/contacts.info',
    getApiV1ContactsInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/contacts.create',
    postApiV1ContactsCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/contacts.update',
    postApiV1ContactsUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/contacts.delete',
    postApiV1ContactsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/contacts.favorite',
    postApiV1ContactsFavoriteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/apps/public/:app-id/incoming',
    postApiAppsPublicAppIdIncomingHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-conference/jitsi.update-timeout',
    postApiV1VideoConferenceJitsiUpdateTimeoutHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/apps/public/:appId/templateMessage',
    postApiAppsPublicAppIdTemplateMessageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
