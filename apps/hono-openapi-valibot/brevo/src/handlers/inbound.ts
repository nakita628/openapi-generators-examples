import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    events: v.array(
                      v.object({
                        date: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Date when email was received on SMTP relay'),
                        ),
                        recipient: v.pipe(
                          v.pipe(v.string(), v.email()),
                          v.description('Recipient’s email address'),
                        ),
                        sender: v.pipe(
                          v.pipe(v.string(), v.email()),
                          v.description('Sender’s email address'),
                        ),
                        uuid: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('UUID that can be used to fetch additional data'),
                        ),
                      }),
                    ),
                  }),
                ),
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
      v.object({
        sender: v.optional(v.string()),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(500n),
          ),
          '100',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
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
                v.partial(
                  v.object({
                    attachments: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            contentId: v.pipe(
                              v.string(),
                              v.description('value of the Content-ID header of the attachment.'),
                            ),
                            contentLength: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('size of the attachment in bytes'),
                            ),
                            contentType: v.pipe(
                              v.string(),
                              v.description('value of the Content-Type header of the attachment'),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description(
                                'filename specified in the Content-Disposition header of the attachment',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'List of attachments of the email. This will be present only after the processing is done.',
                      ),
                    ),
                    deliveredAt: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description(
                        'Date when email was delivered successfully to the client’s webhook',
                      ),
                    ),
                    logs: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            date: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('Date of the event'),
                            ),
                            type: v.pipe(
                              v.picklist([
                                'received',
                                'processed',
                                'webhookFailed',
                                'webhookDelivered',
                              ]),
                              v.description('Type of the event'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'List of events/logs that describe the lifecycle of the email on the Brevo platform',
                      ),
                    ),
                    messageId: v.pipe(
                      v.string(),
                      v.description(
                        'Value of the Message-ID header. This will be present only after the processing is done.',
                      ),
                    ),
                    receivedAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Date when email was received on SMTP relay'),
                      v.metadata({ examples: ['2019-05-25T11:53:26Z'] }),
                    ),
                    recipient: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description('Recipient’s email address'),
                    ),
                    sender: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description('Sender’s email address'),
                    ),
                    subject: v.pipe(
                      v.string(),
                      v.description(
                        'Value of the Subject header. This will be present only after the processing is done.',
                      ),
                    ),
                  }),
                ),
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
    validator('param', v.object({ uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inbound/attachments/:downloadToken',
    describeRoute({
      description: 'This endpoint will retrieve inbound attachment with download token.',
      operationId: 'getInboundEmailAttachment',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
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
    validator('param', v.object({ downloadToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
