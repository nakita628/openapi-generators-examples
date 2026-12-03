import { Elysia } from 'elysia'
import { ErrorModelSchema, SendTransacSmsSchema } from '../../components/schemas'
import { TransactionalsmsModel } from './model'

export const transactionalsms = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, SendTransacSms: SendTransacSmsSchema })
  .post('/transactionalSMS/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendTransacSms',
    response: {
      201: TransactionalsmsModel.sendAsyncTransactionalSmsResponse201,
      400: TransactionalsmsModel.sendAsyncTransactionalSmsResponse400,
    },
    detail: {
      tags: ['Transactional SMS'],
      summary: 'Send SMS message asynchronously to a mobile number',
      description:
        '<Note>If the user includes stop code in the Transactional SMS, then it will be switched to Marketing SMS automatically and it will be interpreted as a Marketing SMS. To send Transactional SMS as Transactional, it is important not to use stop code.\nNote: For adding a stop code, client has to add reply STOP to [STOP_CODE] and the [STOP_CODE] will be replaced with the number.</Note>\n<Note title="For end users in France">Transactional SMS can be sent at any time without time restrictions. However, if a message is categorized as Marketing, it must adhere to specific time restrictions. Messages sent outside of these restricted hours will experience delays and will be processed during allowable times. Specifically, Marketing SMS cannot be processed between 10pm and 8am, on Sundays, and on French public holidays.</Note>',
      operationId: 'sendAsyncTransactionalSms',
    },
  })
  .post('/transactionalSMS/sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendTransacSms',
    response: {
      201: TransactionalsmsModel.sendTransacSmsResponse201,
      400: TransactionalsmsModel.sendTransacSmsResponse400,
      402: 'ErrorModel',
      429: 'ErrorModel',
    },
    detail: {
      tags: ['Transactional SMS'],
      summary: 'Send SMS message to a mobile number',
      description:
        'Send a transactional SMS message to a single mobile number. The `sender`, `recipient`, and either `content` or `templateId` fields are required. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the recipient must be a valid international phone number (6-15 digits, optional leading +). Tags can be a string or an array of up to 10 strings. The SMS type defaults to `transactional` but can be set to `marketing`; if the content includes a stop code, it is automatically treated as marketing. Returns the message ID, SMS count, credits used, and remaining credits.',
      operationId: 'sendTransacSms',
    },
  })
  .get('/transactionalSMS/statistics/aggregatedReport', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransactionalsmsModel.getTransacAggregatedSmsReportQuery,
    response: {
      200: TransactionalsmsModel.getTransacAggregatedSmsReportResponse200,
      400: TransactionalsmsModel.getTransacAggregatedSmsReportResponse400,
    },
    detail: {
      tags: ['Transactional SMS'],
      summary: 'Get your SMS activity aggregated over a period of time',
      description:
        'Retrieve an aggregated report of your transactional SMS activity over a specified time period, including counts for requests, delivered, hard bounces, soft bounces, blocked, unsubscribed, replied, accepted, rejected, and skipped messages. Filter by date range using `startDate` and `endDate` (both required together, YYYY-MM-DD format) or by a number of past `days` (not compatible with date range). You can further narrow results by `tag`. If no date filter is provided, the report covers all available data and returns the auto-detected date range.',
      operationId: 'getTransacAggregatedSmsReport',
    },
  })
  .get('/transactionalSMS/statistics/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransactionalsmsModel.getSmsEventsQuery,
    response: {
      200: TransactionalsmsModel.getSmsEventsResponse200,
      400: TransactionalsmsModel.getSmsEventsResponse400,
    },
    detail: {
      tags: ['Transactional SMS'],
      summary: 'Get all your SMS activity (unaggregated events)',
      description:
        'Retrieve a paginated list of individual SMS event records (unaggregated), including event type, phone number, message ID, timestamp, tag, and reason or reply content where applicable. Results default to 50 per page (max 100) and are sorted in descending order unless overridden. Filter by date range (`startDate`/`endDate`), past `days` (not compatible with date range), specific `event` type (e.g. delivered, bounces, replies), `phoneNumber`, or `tags`. Bounce events include the failure reason, and reply events include the reply content.',
      operationId: 'getSmsEvents',
    },
  })
  .get('/transactionalSMS/statistics/reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransactionalsmsModel.getTransacSmsReportQuery,
    response: {
      200: TransactionalsmsModel.getTransacSmsReportResponse200,
      400: TransactionalsmsModel.getTransacSmsReportResponse400,
    },
    detail: {
      tags: ['Transactional SMS'],
      summary: 'Get your SMS activity aggregated per day',
      description:
        'Retrieve a day-by-day breakdown of your transactional SMS activity, with each entry containing the date and counts for requests, delivered, hard bounces, soft bounces, blocked, unsubscribed, replied, accepted, rejected, and skipped messages. Filter by date range using `startDate` and `endDate` (both required together, YYYY-MM-DD format), by a number of past `days` (not compatible with date range), or by `tag`. Results are sorted in descending order by default unless overridden with the `sort` parameter.',
      operationId: 'getTransacSmsReport',
    },
  })
  .get('/transactionalSMS/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransactionalsmsModel.getSMSTemplatesQuery,
    response: {
      200: TransactionalsmsModel.getSMSTemplatesResponse200,
      400: TransactionalsmsModel.getSMSTemplatesResponse400,
    },
    detail: {
      tags: ['SMS Templates'],
      summary: 'Return all your created SMS templates',
      operationId: 'getSMSTemplates',
    },
  })
