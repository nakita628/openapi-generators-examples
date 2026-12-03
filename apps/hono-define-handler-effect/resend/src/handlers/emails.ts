import { Hono } from 'hono'
import {
  getEmailsHandler,
  postEmailsHandler,
  getEmailsEmailIdHandler,
  patchEmailsEmailIdHandler,
  postEmailsEmailIdCancelHandler,
  postEmailsEmailIdShareHandler,
  postEmailsBatchHandler,
  getEmailsEmailIdAttachmentsHandler,
  getEmailsEmailIdAttachmentsAttachmentIdHandler,
  getEmailsReceivingHandler,
  getEmailsReceivingEmailIdHandler,
  getEmailsReceivingEmailIdAttachmentsHandler,
  getEmailsReceivingEmailIdAttachmentsAttachmentIdHandler,
  getEmailsMetricsHandler,
} from '../routes'

export const emailsHandler = new Hono()
  .get(
    '/emails',
    getEmailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emails',
    postEmailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emails/:email_id',
    getEmailsEmailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/emails/:email_id',
    patchEmailsEmailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emails/:email_id/cancel',
    postEmailsEmailIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emails/:email_id/share',
    postEmailsEmailIdShareHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emails/batch',
    postEmailsBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emails/:email_id/attachments',
    getEmailsEmailIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emails/:email_id/attachments/:attachment_id',
    getEmailsEmailIdAttachmentsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emails/receiving',
    getEmailsReceivingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emails/receiving/:email_id',
    getEmailsReceivingEmailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emails/receiving/:email_id/attachments',
    getEmailsReceivingEmailIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emails/receiving/:email_id/attachments/:attachment_id',
    getEmailsReceivingEmailIdAttachmentsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emails/metrics',
    getEmailsMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
