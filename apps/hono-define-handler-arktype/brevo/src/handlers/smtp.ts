import { Hono } from 'hono'
import {
  getSmtpBlockedContactsHandler,
  deleteSmtpBlockedContactsEmailHandler,
  getSmtpBlockedDomainsHandler,
  postSmtpBlockedDomainsHandler,
  deleteSmtpBlockedDomainsDomainHandler,
  postSmtpDeleteHardbouncesHandler,
  postSmtpEmailHandler,
  deleteSmtpEmailIdentifierHandler,
  getSmtpEmailStatusIdentifierHandler,
  getSmtpEmailsHandler,
  getSmtpEmailsUuidHandler,
  deleteSmtpLogIdentifierHandler,
  getSmtpStatisticsAggregatedReportHandler,
  getSmtpStatisticsEventsHandler,
  getSmtpStatisticsReportsHandler,
  postSmtpTemplatePreviewHandler,
  getSmtpTemplatesHandler,
  postSmtpTemplatesHandler,
  getSmtpTemplatesTemplateIdHandler,
  putSmtpTemplatesTemplateIdHandler,
  deleteSmtpTemplatesTemplateIdHandler,
  postSmtpTemplatesTemplateIdSendTestHandler,
} from '../routes'

export const smtpHandler = new Hono()
  .get(
    '/smtp/blockedContacts',
    getSmtpBlockedContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/smtp/blockedContacts/:email',
    deleteSmtpBlockedContactsEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/smtp/blockedDomains',
    getSmtpBlockedDomainsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/smtp/blockedDomains',
    postSmtpBlockedDomainsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/smtp/blockedDomains/:domain',
    deleteSmtpBlockedDomainsDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/smtp/deleteHardbounces',
    postSmtpDeleteHardbouncesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/smtp/email',
    postSmtpEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/smtp/email/:identifier',
    deleteSmtpEmailIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/smtp/emailStatus/:identifier',
    getSmtpEmailStatusIdentifierHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/smtp/emails',
    getSmtpEmailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/smtp/emails/:uuid',
    getSmtpEmailsUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/smtp/log/:identifier',
    deleteSmtpLogIdentifierHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/smtp/statistics/aggregatedReport',
    getSmtpStatisticsAggregatedReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/smtp/statistics/events',
    getSmtpStatisticsEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/smtp/statistics/reports',
    getSmtpStatisticsReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/smtp/template/preview',
    postSmtpTemplatePreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/smtp/templates',
    getSmtpTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/smtp/templates',
    postSmtpTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/smtp/templates/:templateId',
    getSmtpTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/smtp/templates/:templateId',
    putSmtpTemplatesTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/smtp/templates/:templateId',
    deleteSmtpTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/smtp/templates/:templateId/sendTest',
    postSmtpTemplatesTemplateIdSendTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
