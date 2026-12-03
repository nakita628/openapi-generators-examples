import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, ErrorModelResponse } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    events: Type.Optional(
                      Type.Array(
                        Type.Object({
                          date: Type.String({
                            format: 'date-time',
                            description: 'Date when email was received on SMTP relay',
                          }),
                          recipient: Type.String({
                            format: 'email',
                            description: 'Recipient’s email address',
                          }),
                          sender: Type.String({
                            format: 'email',
                            description: 'Sender’s email address',
                          }),
                          uuid: Type.String({
                            format: 'uuid',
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
      toStandardSchemaV1(
        Type.Object({
          sender: Type.Optional(Type.String()),
          startDate: Type.Optional(Type.String()),
          endDate: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    attachments: Type.Optional(
                      Type.Array(
                        Type.Object({
                          contentId: Type.Optional(
                            Type.String({
                              description: 'value of the Content-ID header of the attachment.',
                            }),
                          ),
                          contentLength: Type.Optional(
                            Type.Integer({ description: 'size of the attachment in bytes' }),
                          ),
                          contentType: Type.Optional(
                            Type.String({
                              description: 'value of the Content-Type header of the attachment',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description:
                                'filename specified in the Content-Disposition header of the attachment',
                            }),
                          ),
                        }),
                        {
                          description:
                            'List of attachments of the email. This will be present only after the processing is done.',
                        },
                      ),
                    ),
                    deliveredAt: Type.Optional(
                      Type.Union([
                        Type.String({
                          format: 'date-time',
                          description:
                            'Date when email was delivered successfully to the client’s webhook',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    logs: Type.Optional(
                      Type.Array(
                        Type.Object({
                          date: Type.Optional(
                            Type.String({ format: 'date-time', description: 'Date of the event' }),
                          ),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('received'),
                                Type.Literal('processed'),
                                Type.Literal('webhookFailed'),
                                Type.Literal('webhookDelivered'),
                              ],
                              { description: 'Type of the event' },
                            ),
                          ),
                        }),
                        {
                          description:
                            'List of events/logs that describe the lifecycle of the email on the Brevo platform',
                        },
                      ),
                    ),
                    messageId: Type.Optional(
                      Type.String({
                        description:
                          'Value of the Message-ID header. This will be present only after the processing is done.',
                      }),
                    ),
                    receivedAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Date when email was received on SMTP relay',
                        examples: ['2019-05-25T11:53:26Z'],
                      }),
                    ),
                    recipient: Type.Optional(
                      Type.String({ format: 'email', description: 'Recipient’s email address' }),
                    ),
                    sender: Type.Optional(
                      Type.String({ format: 'email', description: 'Sender’s email address' }),
                    ),
                    subject: Type.Optional(
                      Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'UUID not found',
        },
      },
      summary: 'Fetch all events history for one particular received email.',
      tags: ['Inbound Parsing'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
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
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Download token not found',
        },
      },
      summary: 'Retrieve inbound attachment with download token.',
      tags: ['Inbound Parsing'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ downloadToken: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
