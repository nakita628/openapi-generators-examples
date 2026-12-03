import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    events: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          date: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'Date when email was received on SMTP relay' }),
                          recipient: Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({ description: 'Recipient’s email address' }),
                          sender: Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({ description: 'Sender’s email address' }),
                          uuid: Schema.String.check(Schema.isUUID()).annotate({
                            description: 'UUID that can be used to fetch additional data',
                          }),
                        }),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sender: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(500n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attachments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          contentId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'value of the Content-ID header of the attachment.',
                            }),
                          ),
                          contentLength: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'size of the attachment in bytes',
                            }),
                          ),
                          contentType: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'value of the Content-Type header of the attachment',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'filename specified in the Content-Disposition header of the attachment',
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          'List of attachments of the email. This will be present only after the processing is done.',
                      }),
                    ),
                    deliveredAt: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({
                        description:
                          'Date when email was delivered successfully to the client’s webhook',
                      }),
                    ),
                    logs: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({ description: 'Date of the event' }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'received',
                              'processed',
                              'webhookFailed',
                              'webhookDelivered',
                            ]).annotate({ description: 'Type of the event' }),
                          ),
                        }),
                      ).annotate({
                        description:
                          'List of events/logs that describe the lifecycle of the email on the Brevo platform',
                      }),
                    ),
                    messageId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Value of the Message-ID header. This will be present only after the processing is done.',
                      }),
                    ),
                    receivedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'Date when email was received on SMTP relay',
                        jsonSchemaExamples: ['2019-05-25T11:53:26Z'],
                      }),
                    ),
                    recipient: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({ description: 'Recipient’s email address' }),
                    ),
                    sender: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({ description: 'Sender’s email address' }),
                    ),
                    subject: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Value of the Subject header. This will be present only after the processing is done.',
                      }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'UUID not found',
        },
      },
      summary: 'Fetch all events history for one particular received email.',
      tags: ['Inbound Parsing'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inbound/attachments/:downloadToken',
    describeRoute({
      description: 'This endpoint will retrieve inbound attachment with download token.',
      operationId: 'getInboundEmailAttachment',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Download token not found',
        },
      },
      summary: 'Retrieve inbound attachment with download token.',
      tags: ['Inbound Parsing'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ downloadToken: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
