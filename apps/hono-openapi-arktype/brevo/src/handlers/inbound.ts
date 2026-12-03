import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorModelSchema, ErrorModelResponse } from '../components'

export const inboundHandler = new Hono()
  .get(
    '/inbound/events',
    describeRoute({
      description:
        'This endpoint will show the list of all the events for the received emails. When no date range is provided, the last 30 days of events are returned by default.',
      operationId: 'getInboundEmailEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    events: [
                      {
                        date: '2017-03-11T12:30:00.000Z',
                        recipient: 'alexa@example.com',
                        sender: 'john@example.com',
                        uuid: '1a825d56-029b-4a41-b8e4-1a825d56',
                      },
                      {
                        date: '2017-03-12T12:30:00.000Z',
                        recipient: 'bob@example.com',
                        sender: 'alice@example.com',
                        uuid: '1a825d56-029b-4a41-b8e4-61670463431b',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  'events?': type(
                    type({
                      date: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Date when email was received on SMTP relay'),
                      recipient: type('string.email').describe('Recipient’s email address'),
                      sender: type('string.email').describe('Sender’s email address'),
                      uuid: type('string.uuid').describe(
                        'UUID that can be used to fetch additional data',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'List of events for received emails.',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get the list of all the events for the received emails.',
      tags: ['Inbound Parsing'],
    }),
    validator(
      'query',
      type({
        'sender?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inbound/events/:uuid',
    describeRoute({
      description:
        'This endpoint will show the list of all events history for one particular received email.',
      operationId: 'getInboundEmailEventsByUuid',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    attachments: [
                      {
                        contentId: null,
                        contentLength: 12345,
                        contentType: 'application/pdf',
                        name: 'invoice.pdf',
                      },
                    ],
                    deliveredAt: '2017-03-12T12:31:00.000Z',
                    logs: [
                      { date: '2017-03-12T12:30:00.000Z', type: 'received' },
                      { date: '2017-03-12T12:30:04.000Z', type: 'webhookFailed' },
                      { date: '2017-03-12T12:31:04.000Z', type: 'webhookDelivered' },
                    ],
                    messageId: '<a_nice@message.id>',
                    receivedAt: '2017-03-12T12:30:00.000Z',
                    recipient: 'bob@example.com',
                    sender: 'alice@example.com',
                    subject: 'Re: Question about your API',
                  },
                },
              },
              schema: resolver(
                type({
                  'attachments?': type(
                    type({
                      'contentId?': type('string').describe(
                        'value of the Content-ID header of the attachment.',
                      ),
                      'contentLength?': type('number.integer').describe(
                        'size of the attachment in bytes',
                      ),
                      'contentType?': type('string').describe(
                        'value of the Content-Type header of the attachment',
                      ),
                      'name?': type('string').describe(
                        'filename specified in the Content-Disposition header of the attachment',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      'List of attachments of the email. This will be present only after the processing is done.',
                    ),
                  'deliveredAt?': type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('Date when email was delivered successfully to the client’s webhook'),
                  'logs?': type(
                    type({
                      'date?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Date of the event'),
                      'type?': type(
                        "'received' | 'processed' | 'webhookFailed' | 'webhookDelivered'",
                      ).describe('Type of the event'),
                    }),
                  )
                    .array()
                    .describe(
                      'List of events/logs that describe the lifecycle of the email on the Brevo platform',
                    ),
                  'messageId?': type('string').describe(
                    'Value of the Message-ID header. This will be present only after the processing is done.',
                  ),
                  'receivedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Date when email was received on SMTP relay'),
                  'recipient?': type('string.email').describe('Recipient’s email address'),
                  'sender?': type('string.email').describe('Sender’s email address'),
                  'subject?': type('string').describe(
                    'Value of the Subject header. This will be present only after the processing is done.',
                  ),
                }),
              ),
            },
          },
          description: 'Detailed information and event history for the specified received email.',
        },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'UUID not found',
        },
      },
      summary: 'Fetch all events history for one particular received email.',
      tags: ['Inbound Parsing'],
    }),
    validator('param', type({ uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inbound/attachments/:downloadToken',
    describeRoute({
      description: 'This endpoint will retrieve inbound attachment with download token.',
      operationId: 'getInboundEmailAttachment',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
          description: 'Attachment information',
          headers: {
            'Content-Disposition': {
              schema: { example: 'attachment; filename="download.png"', type: 'string' },
            },
            'Content-Length': { schema: { example: 4032, type: 'integer' } },
            'Content-Type': { schema: { example: 'image/png', type: 'string' } },
          },
        },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Download token not found',
        },
      },
      summary: 'Retrieve inbound attachment with download token.',
      tags: ['Inbound Parsing'],
    }),
    validator('param', type({ downloadToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
