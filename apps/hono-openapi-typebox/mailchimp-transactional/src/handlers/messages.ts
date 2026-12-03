import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MessagesCancelScheduledRequestSchema,
  MessagesContentRequestSchema,
  MessagesContentResponseSchema,
  MessagesInfoRequestSchema,
  MessagesInfoResponseSchema,
  MessagesListScheduledRequestSchema,
  MessagesListScheduledResponseSchema,
  MessagesParseRequestSchema,
  MessagesParseResponseSchema,
  MessagesRescheduleRequestSchema,
  MessagesScheduledSchema,
  MessagesSearchRequestSchema,
  MessagesSearchResponseSchema,
  MessagesSearchTimeSeriesRequestSchema,
  MessagesSearchTimeSeriesResponseSchema,
  MessagesSendMcTemplateRequestSchema,
  MessagesSendRawRequestSchema,
  MessagesSendRequestSchema,
  MessagesSendResponseSchema,
  MessagesSendSmsRequestSchema,
  MessagesSendSmsResponseSchema,
  MessagesSendTemplateRequestSchema,
  UnauthorizedResponse,
  MessageNotFoundResponse,
  MessageServiceUnavailableResponse,
  MessageSmsSubaccountNotFoundResponse,
  MessageSubaccountNotFoundResponse,
  MessageTemplateOrSubaccountNotFoundResponse,
  PaymentRequiredResponse,
  ServerErrorResponse,
  ValidationErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const messagesHandler = new Hono()
  .post(
    '/messages/send',
    describeRoute({
      tags: ['Messages'],
      summary: 'Send a new transactional message through the Transactional API.',
      description:
        'Send a new transactional message through Mandrill\n\n<table class="simple top30 errors">\n     <thead><tr><th colspan="1">Note</th></tr></thead>\n     <tbody>\n         <tr>\n             <td class="param-desc">\n                 If you signed up for a Mandrill account on or after December 1st, 2015, you must add SPF and DKIM records and verify ownership of your sending domains before you can send email through your account. Mandrill will not send any email from unverified domains or domains without valid SPF and DKIM records, including public domains like gmail.com, yahoo.com, and more.<br><br>Custom signing domains are only available to Mandrill accounts created before December 1st, 2015. If you signed up for a new Mandrill account on or after December 1st, 2015, the signing_domain parameter will be ignored.<br><br>Mail sent from unverified domains or domains without valid SPF and DKIM records will be rejected with the reject_reason, unsigned.<br><br>Learn more about <a href=\'https://mailchimp.com/developer/transactional/docs/authentication-delivery/#authentication\'>SPF and DKIM</a>, and <a href=\'https://mailchimp.com/developer/transactional/guides/send-first-email/#verify-domain-ownership\'>domain verification</a>\n             </td>\n         </tr>\n     </tbody>\n </table>',
      operationId: 'messages/send',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessagesSendResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '404': MessageSubaccountNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/send-template',
    describeRoute({
      tags: ['Messages'],
      summary: 'Send a new transactional message using a template',
      description:
        'Send a new transactional message using a template. If you signed up for a Mandrill account on or after December 1st, 2015, you must add SPF and DKIM records and verify ownership of your sending domains before you can send email through your account. Mandrill will not send any email from unverified domains or domains without valid SPF and DKIM records, including public domains like gmail.com, yahoo.com, and more. Custom signing domains are only available to Mandrill accounts created before December 1st, 2015. If you signed up for a new Mandrill account on or after December 1st, 2015, the signing_domain parameter will be ignored. Mail sent from unverified domains or domains without valid SPF and DKIM records will be rejected with the reject_reason, unsigned.',
      operationId: 'messages/send-template',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessagesSendResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '404': MessageTemplateOrSubaccountNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesSendTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/send-mc-template',
    describeRoute({
      tags: ['Messages'],
      summary: 'Send using Mailchimp template',
      description:
        'Send a new transactional message through Mandrill using a Mailchimp Transactional template.',
      operationId: 'messages/send-mc-template',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessagesSendResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '404': MessageTemplateOrSubaccountNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesSendMcTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/search',
    describeRoute({
      tags: ['Messages'],
      summary: 'Search recently sent messages',
      description:
        'Search recently sent messages and optionally narrow by date range, tags, senders, and API keys. Results can include both email and SMS messages. If no date range is specified, results within the last 7 days are returned.',
      operationId: 'messages/search',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessagesSearchResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
        '503': MessageServiceUnavailableResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/search-time-series',
    describeRoute({
      tags: ['Messages'],
      summary: 'Get time series data for message search',
      description:
        'Search the content of recently sent messages and return the aggregated hourly stats for matching messages.',
      operationId: 'messages/search-time-series',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessagesSearchTimeSeriesResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
        '503': MessageServiceUnavailableResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesSearchTimeSeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/info',
    describeRoute({
      tags: ['Messages'],
      summary: 'Get information about a single sent message',
      description:
        'Returns detailed information about a single sent message. Can return either email or SMS message information depending on the message type.',
      operationId: 'messages/info',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessagesInfoResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': MessageNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/content',
    describeRoute({
      tags: ['Messages'],
      summary: 'Get the full content of a sent message',
      description:
        'Returns the full content of a recently sent message. For email messages, includes HTML, text, and attachments. For SMS messages, includes text content and SMS-specific fields.',
      operationId: 'messages/content',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessagesContentResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': MessageNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesContentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/parse',
    describeRoute({
      tags: ['Messages'],
      summary: 'Parse a MIME message',
      description:
        'Parse the full MIME document for an email message, returning the content of the message broken into its constituent pieces.',
      operationId: 'messages/parse',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessagesParseResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '422': ValidationErrorResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesParseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/send-raw',
    describeRoute({
      tags: ['Messages'],
      summary: 'Send a raw MIME message through Mandrill',
      description:
        "Send a raw MIME document for a message, and send it exactly as if it were sent through Mandrill's SMTP servers.",
      operationId: 'messages/send-raw',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessagesSendResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '404': MessageSubaccountNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesSendRawRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/list-scheduled',
    describeRoute({
      tags: ['Messages'],
      summary: 'Get scheduled emails',
      description: 'Queries your scheduled emails.',
      operationId: 'messages/list-scheduled',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessagesListScheduledResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesListScheduledRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/cancel-scheduled',
    describeRoute({
      tags: ['Messages'],
      summary: 'Cancel a scheduled email',
      description: 'Cancels a scheduled email.',
      operationId: 'messages/cancel-scheduled',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessagesScheduledSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': MessageNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesCancelScheduledRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/reschedule',
    describeRoute({
      tags: ['Messages'],
      summary: 'Reschedule a scheduled email',
      description: 'Reschedules a scheduled email.',
      operationId: 'messages/reschedule',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessagesScheduledSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': MessageNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesRescheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/send-sms',
    describeRoute({
      tags: ['Messages'],
      summary: 'Send SMS message',
      description: 'Send a new SMS message through Mandrill',
      operationId: 'messages/send-sms',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessagesSendSmsResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': MessageSmsSubaccountNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MessagesSendSmsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
