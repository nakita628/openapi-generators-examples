import { Hono } from 'hono'
import {
  putSmsCancelAllHandler,
  getSmsEmailSmsHandler,
  postSmsEmailSmsHandler,
  getSmsEmailSmsStrippedStringsHandler,
  postSmsEmailSmsStrippedStringsHandler,
  getSmsEmailSmsStrippedStringsRuleIdHandler,
  putSmsEmailSmsStrippedStringsRuleIdHandler,
  deleteSmsEmailSmsStrippedStringsRuleIdHandler,
  getSmsEmailSmsEmailAddressIdHandler,
  putSmsEmailSmsEmailAddressIdHandler,
  deleteSmsEmailSmsEmailAddressIdHandler,
  getSmsHistoryExportFilenameFilenameHandler,
  getSmsHistoryDateFromDateFromDateToDateToHandler,
  getSmsInboundHandler,
  postSmsInboundHandler,
  putSmsInboundReadHandler,
  putSmsInboundReadMessageIdHandler,
  getSmsInboundOutboundMessageIdHandler,
  postSmsPriceHandler,
  getSmsReceiptsHandler,
  postSmsReceiptsHandler,
  putSmsReceiptsReadHandler,
  getSmsReceiptsMessageIdHandler,
  postSmsSendHandler,
  getSmsTemplatesHandler,
  postSmsTemplatesHandler,
  putSmsTemplatesTemplateIdHandler,
  deleteSmsTemplatesTemplateIdHandler,
  putSmsMessageIdCancelHandler,
} from '../routes'

export const smsHandler = new Hono()
  .put(
    '/sms/cancel-all',
    putSmsCancelAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/email-sms',
    getSmsEmailSmsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sms/email-sms',
    postSmsEmailSmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/email-sms-stripped-strings',
    getSmsEmailSmsStrippedStringsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sms/email-sms-stripped-strings',
    postSmsEmailSmsStrippedStringsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/email-sms-stripped-strings/:rule_id',
    getSmsEmailSmsStrippedStringsRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sms/email-sms-stripped-strings/:rule_id',
    putSmsEmailSmsStrippedStringsRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sms/email-sms-stripped-strings/:rule_id',
    deleteSmsEmailSmsStrippedStringsRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/email-sms/:email_address_id',
    getSmsEmailSmsEmailAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sms/email-sms/:email_address_id',
    putSmsEmailSmsEmailAddressIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sms/email-sms/:email_address_id',
    deleteSmsEmailSmsEmailAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/history/export?filename=:filename',
    getSmsHistoryExportFilenameFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/history?date_from=:date_from&date_to=:date_to',
    getSmsHistoryDateFromDateFromDateToDateToHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/inbound',
    getSmsInboundHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sms/inbound',
    postSmsInboundHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sms/inbound-read',
    putSmsInboundReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sms/inbound-read/:message_id',
    putSmsInboundReadMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/inbound/:outbound_message_id',
    getSmsInboundOutboundMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sms/price',
    postSmsPriceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/receipts',
    getSmsReceiptsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sms/receipts',
    postSmsReceiptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sms/receipts-read',
    putSmsReceiptsReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/receipts/:message_id',
    getSmsReceiptsMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sms/send',
    postSmsSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/templates',
    getSmsTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sms/templates',
    postSmsTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sms/templates/:template_id',
    putSmsTemplatesTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sms/templates/:template_id',
    deleteSmsTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sms/:message_id/cancel',
    putSmsMessageIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
