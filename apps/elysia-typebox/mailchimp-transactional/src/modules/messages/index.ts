import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  InvalidKeyErrorSchema,
  MergeVarSchema,
  MessageNotFoundErrorSchema,
  MessageServiceUnavailableErrorSchema,
  MessageSmsSubaccountNotFoundErrorSchema,
  MessageSubaccountNotFoundErrorSchema,
  MessagesCancelScheduledRequestSchema,
  MessagesClickDetailSchema,
  MessagesContentRequestSchema,
  MessagesContentResponseSchema,
  MessagesEmailContentSchema,
  MessagesEmailDetailsSchema,
  MessagesEmailInfoSchema,
  MessagesInfoRequestSchema,
  MessagesInfoResponseSchema,
  MessagesListScheduledRequestSchema,
  MessagesListScheduledResponseSchema,
  MessagesMessageBaseSchema,
  MessagesOpenDetailSchema,
  MessagesParseRequestSchema,
  MessagesParseResponseSchema,
  MessagesRequestComponentSchema,
  MessagesRescheduleRequestSchema,
  MessagesScheduledSchema,
  MessagesSearchRequestSchema,
  MessagesSearchResponseSchema,
  MessagesSearchTimeSeriesSchema,
  MessagesSearchTimeSeriesRequestSchema,
  MessagesSearchTimeSeriesResponseSchema,
  MessagesSendMcTemplateRequestSchema,
  MessagesSendRawRequestSchema,
  MessagesSendRequestSchema,
  MessagesSendResponseSchema,
  MessagesSendResultSchema,
  MessagesSendSmsRequestSchema,
  MessagesSendSmsResponseSchema,
  MessagesSendTemplateRequestSchema,
  MessagesSmsContentSchema,
  MessagesSmsEventSchema,
  MessagesSmsInfoSchema,
  MessagesSmsMessageSchema,
  MessagesSmtpEventSchema,
  MessagesTrackingFieldsSchema,
  PaymentRequiredErrorSchema,
  ServerErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    MergeVar: MergeVarSchema,
    MessageNotFoundError: MessageNotFoundErrorSchema,
    MessageServiceUnavailableError: MessageServiceUnavailableErrorSchema,
    MessageSmsSubaccountNotFoundError: MessageSmsSubaccountNotFoundErrorSchema,
    MessageSubaccountNotFoundError: MessageSubaccountNotFoundErrorSchema,
    MessagesCancelScheduledRequest: MessagesCancelScheduledRequestSchema,
    MessagesClickDetail: MessagesClickDetailSchema,
    MessagesContentRequest: MessagesContentRequestSchema,
    MessagesContentResponse: MessagesContentResponseSchema,
    MessagesEmailContent: MessagesEmailContentSchema,
    MessagesEmailDetails: MessagesEmailDetailsSchema,
    MessagesEmailInfo: MessagesEmailInfoSchema,
    MessagesInfoRequest: MessagesInfoRequestSchema,
    MessagesInfoResponse: MessagesInfoResponseSchema,
    MessagesListScheduledRequest: MessagesListScheduledRequestSchema,
    MessagesListScheduledResponse: MessagesListScheduledResponseSchema,
    MessagesMessageBase: MessagesMessageBaseSchema,
    MessagesOpenDetail: MessagesOpenDetailSchema,
    MessagesParseRequest: MessagesParseRequestSchema,
    MessagesParseResponse: MessagesParseResponseSchema,
    MessagesRequestComponent: MessagesRequestComponentSchema,
    MessagesRescheduleRequest: MessagesRescheduleRequestSchema,
    MessagesScheduled: MessagesScheduledSchema,
    MessagesSearchRequest: MessagesSearchRequestSchema,
    MessagesSearchResponse: MessagesSearchResponseSchema,
    MessagesSearchTimeSeries: MessagesSearchTimeSeriesSchema,
    MessagesSearchTimeSeriesRequest: MessagesSearchTimeSeriesRequestSchema,
    MessagesSearchTimeSeriesResponse: MessagesSearchTimeSeriesResponseSchema,
    MessagesSendMcTemplateRequest: MessagesSendMcTemplateRequestSchema,
    MessagesSendRawRequest: MessagesSendRawRequestSchema,
    MessagesSendRequest: MessagesSendRequestSchema,
    MessagesSendResponse: MessagesSendResponseSchema,
    MessagesSendResult: MessagesSendResultSchema,
    MessagesSendSmsRequest: MessagesSendSmsRequestSchema,
    MessagesSendSmsResponse: MessagesSendSmsResponseSchema,
    MessagesSendTemplateRequest: MessagesSendTemplateRequestSchema,
    MessagesSmsContent: MessagesSmsContentSchema,
    MessagesSmsEvent: MessagesSmsEventSchema,
    MessagesSmsInfo: MessagesSmsInfoSchema,
    MessagesSmsMessage: MessagesSmsMessageSchema,
    MessagesSmtpEvent: MessagesSmtpEventSchema,
    MessagesTrackingFields: MessagesTrackingFieldsSchema,
    PaymentRequiredError: PaymentRequiredErrorSchema,
    ServerError: ServerErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/messages/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesSendRequest',
    response: {
      200: 'MessagesSendResponse',
      401: 'InvalidKeyError',
      402: 'PaymentRequiredError',
      404: 'MessageSubaccountNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Send a new transactional message through the Transactional API.',
      description:
        'Send a new transactional message through Mandrill\n\n<table class="simple top30 errors">\n     <thead><tr><th colspan="1">Note</th></tr></thead>\n     <tbody>\n         <tr>\n             <td class="param-desc">\n                 If you signed up for a Mandrill account on or after December 1st, 2015, you must add SPF and DKIM records and verify ownership of your sending domains before you can send email through your account. Mandrill will not send any email from unverified domains or domains without valid SPF and DKIM records, including public domains like gmail.com, yahoo.com, and more.<br><br>Custom signing domains are only available to Mandrill accounts created before December 1st, 2015. If you signed up for a new Mandrill account on or after December 1st, 2015, the signing_domain parameter will be ignored.<br><br>Mail sent from unverified domains or domains without valid SPF and DKIM records will be rejected with the reject_reason, unsigned.<br><br>Learn more about <a href=\'https://mailchimp.com/developer/transactional/docs/authentication-delivery/#authentication\'>SPF and DKIM</a>, and <a href=\'https://mailchimp.com/developer/transactional/guides/send-first-email/#verify-domain-ownership\'>domain verification</a>\n             </td>\n         </tr>\n     </tbody>\n </table>',
      operationId: 'messages/send',
    },
  })
  .post('/messages/send-template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesSendTemplateRequest',
    response: {
      200: 'MessagesSendResponse',
      401: 'InvalidKeyError',
      402: 'PaymentRequiredError',
      404: MessagesModel.messagesSendTemplateResponse404,
      500: 'ServerError',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Send a new transactional message using a template',
      description:
        'Send a new transactional message using a template. If you signed up for a Mandrill account on or after December 1st, 2015, you must add SPF and DKIM records and verify ownership of your sending domains before you can send email through your account. Mandrill will not send any email from unverified domains or domains without valid SPF and DKIM records, including public domains like gmail.com, yahoo.com, and more. Custom signing domains are only available to Mandrill accounts created before December 1st, 2015. If you signed up for a new Mandrill account on or after December 1st, 2015, the signing_domain parameter will be ignored. Mail sent from unverified domains or domains without valid SPF and DKIM records will be rejected with the reject_reason, unsigned.',
      operationId: 'messages/send-template',
    },
  })
  .post('/messages/send-mc-template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesSendMcTemplateRequest',
    response: {
      200: 'MessagesSendResponse',
      401: 'InvalidKeyError',
      402: 'PaymentRequiredError',
      404: MessagesModel.messagesSendMcTemplateResponse404,
      500: 'ServerError',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Send using Mailchimp template',
      description:
        'Send a new transactional message through Mandrill using a Mailchimp Transactional template.',
      operationId: 'messages/send-mc-template',
    },
  })
  .post('/messages/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesSearchRequest',
    response: {
      200: 'MessagesSearchResponse',
      401: 'InvalidKeyError',
      500: 'ServerError',
      503: 'MessageServiceUnavailableError',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Search recently sent messages',
      description:
        'Search recently sent messages and optionally narrow by date range, tags, senders, and API keys. Results can include both email and SMS messages. If no date range is specified, results within the last 7 days are returned.',
      operationId: 'messages/search',
    },
  })
  .post('/messages/search-time-series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesSearchTimeSeriesRequest',
    response: {
      200: 'MessagesSearchTimeSeriesResponse',
      401: 'InvalidKeyError',
      500: 'ServerError',
      503: 'MessageServiceUnavailableError',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Get time series data for message search',
      description:
        'Search the content of recently sent messages and return the aggregated hourly stats for matching messages.',
      operationId: 'messages/search-time-series',
    },
  })
  .post('/messages/info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesInfoRequest',
    response: {
      200: 'MessagesInfoResponse',
      401: 'InvalidKeyError',
      404: 'MessageNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Get information about a single sent message',
      description:
        'Returns detailed information about a single sent message. Can return either email or SMS message information depending on the message type.',
      operationId: 'messages/info',
    },
  })
  .post('/messages/content', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesContentRequest',
    response: {
      200: 'MessagesContentResponse',
      401: 'InvalidKeyError',
      404: 'MessageNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Get the full content of a sent message',
      description:
        'Returns the full content of a recently sent message. For email messages, includes HTML, text, and attachments. For SMS messages, includes text content and SMS-specific fields.',
      operationId: 'messages/content',
    },
  })
  .post('/messages/parse', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesParseRequest',
    response: {
      200: 'MessagesParseResponse',
      401: 'InvalidKeyError',
      422: 'ValidationError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Parse a MIME message',
      description:
        'Parse the full MIME document for an email message, returning the content of the message broken into its constituent pieces.',
      operationId: 'messages/parse',
    },
  })
  .post('/messages/send-raw', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesSendRawRequest',
    response: {
      200: 'MessagesSendResponse',
      401: 'InvalidKeyError',
      402: 'PaymentRequiredError',
      404: 'MessageSubaccountNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Send a raw MIME message through Mandrill',
      description:
        "Send a raw MIME document for a message, and send it exactly as if it were sent through Mandrill's SMTP servers.",
      operationId: 'messages/send-raw',
    },
  })
  .post('/messages/list-scheduled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesListScheduledRequest',
    response: { 200: 'MessagesListScheduledResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Messages'],
      summary: 'Get scheduled emails',
      description: 'Queries your scheduled emails.',
      operationId: 'messages/list-scheduled',
    },
  })
  .post('/messages/cancel-scheduled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesCancelScheduledRequest',
    response: {
      200: 'MessagesScheduled',
      401: 'InvalidKeyError',
      404: 'MessageNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Cancel a scheduled email',
      description: 'Cancels a scheduled email.',
      operationId: 'messages/cancel-scheduled',
    },
  })
  .post('/messages/reschedule', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesRescheduleRequest',
    response: {
      200: 'MessagesScheduled',
      401: 'InvalidKeyError',
      404: 'MessageNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Reschedule a scheduled email',
      description: 'Reschedules a scheduled email.',
      operationId: 'messages/reschedule',
    },
  })
  .post('/messages/send-sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesSendSmsRequest',
    response: {
      200: 'MessagesSendSmsResponse',
      401: 'InvalidKeyError',
      404: 'MessageSmsSubaccountNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Send SMS message',
      description: 'Send a new SMS message through Mandrill',
      operationId: 'messages/send-sms',
    },
  })
