import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  events: z
                    .array(
                      z.object({
                        date: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Date when email was received on SMTP relay' }),
                        recipient: z.email().meta({ description: 'Recipient’s email address' }),
                        sender: z.email().meta({ description: 'Sender’s email address' }),
                        uuid: z
                          .uuid()
                          .meta({ description: 'UUID that can be used to fetch additional data' }),
                      }),
                    )
                    .exactOptional(),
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
      z.object({
        sender: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(500n)).default(100n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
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
                z.object({
                  attachments: z
                    .array(
                      z.object({
                        contentId: z
                          .string()
                          .meta({
                            description: 'value of the Content-ID header of the attachment.',
                          })
                          .exactOptional(),
                        contentLength: z
                          .int()
                          .meta({ description: 'size of the attachment in bytes' })
                          .exactOptional(),
                        contentType: z
                          .string()
                          .meta({
                            description: 'value of the Content-Type header of the attachment',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description:
                              'filename specified in the Content-Disposition header of the attachment',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'List of attachments of the email. This will be present only after the processing is done.',
                    })
                    .exactOptional(),
                  deliveredAt: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({
                      description:
                        'Date when email was delivered successfully to the client’s webhook',
                    })
                    .exactOptional(),
                  logs: z
                    .array(
                      z.object({
                        date: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Date of the event' })
                          .exactOptional(),
                        type: z
                          .enum(['received', 'processed', 'webhookFailed', 'webhookDelivered'])
                          .meta({ description: 'Type of the event' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'List of events/logs that describe the lifecycle of the email on the Brevo platform',
                    })
                    .exactOptional(),
                  messageId: z
                    .string()
                    .meta({
                      description:
                        'Value of the Message-ID header. This will be present only after the processing is done.',
                    })
                    .exactOptional(),
                  receivedAt: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description: 'Date when email was received on SMTP relay',
                      examples: ['2019-05-25T11:53:26Z'],
                    })
                    .exactOptional(),
                  recipient: z
                    .email()
                    .meta({ description: 'Recipient’s email address' })
                    .exactOptional(),
                  sender: z.email().meta({ description: 'Sender’s email address' }).exactOptional(),
                  subject: z
                    .string()
                    .meta({
                      description:
                        'Value of the Subject header. This will be present only after the processing is done.',
                    })
                    .exactOptional(),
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
    validator('param', z.object({ uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inbound/attachments/:downloadToken',
    describeRoute({
      description: 'This endpoint will retrieve inbound attachment with download token.',
      operationId: 'getInboundEmailAttachment',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(z.file()) } },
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
    validator('param', z.object({ downloadToken: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
