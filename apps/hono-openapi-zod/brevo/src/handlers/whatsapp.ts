import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorModelResponse } from '../components'

export const whatsappHandler = new Hono()
  .post(
    '/whatsapp/sendMessage',
    describeRoute({
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\nThis endpoint is used to send a WhatsApp message. <br/>(**The first message you send using the API must contain a Template ID. You must create a template on WhatsApp on the Brevo platform to fetch the Template ID.**)',
      operationId: 'sendWhatsappMessage',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  messageId: z
                    .uuidv4()
                    .meta({
                      description: 'messageId of sent message',
                      examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                    }),
                }),
              ),
            },
          },
          description: 'successfully created',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Send a WhatsApp message',
      tags: ['Transactional WhatsApp'],
    }),
    validator(
      'json',
      z.xor([
        z.object({
          contactNumbers: z
            .array(
              z
                .string()
                .meta({
                  description: 'WhatsApp Number with country code. Example, 85264318721',
                  examples: [919876543210],
                }),
            )
            .meta({ description: 'List of phone numbers of the contacts' }),
          params: z
            .object({})
            .meta({
              description:
                'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
              examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
            })
            .exactOptional(),
          senderNumber: z
            .string()
            .meta({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              examples: [919876543210],
            }),
          templateId: z.int().meta({ description: 'ID of the template to send', examples: [123] }),
        }),
        z.object({
          contactNumbers: z
            .array(
              z
                .string()
                .meta({
                  description: 'WhatsApp Number with country code. Example, 85264318721',
                  examples: [919876543210],
                }),
            )
            .meta({ description: 'List of phone numbers of the contacts' }),
          senderNumber: z
            .string()
            .meta({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              examples: [919876543210],
            }),
          text: z
            .string()
            .meta({
              description:
                'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
              examples: ['Hi! There i am a message'],
            }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsapp/statistics/events',
    describeRoute({
      description:
        'This endpoint will show the unaggregated statistics for WhatsApp activity (30 days by default if `startDate` and `endDate` or `days` is not passed. The date range can not exceed 90 days)',
      operationId: 'getWhatsappEventReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    events: [
                      {
                        contactNumber: 919876543211,
                        date: '2017-03-12T12:30:00Z',
                        event: 'sent',
                        messageId: '23befbae-1505-47a8-bd27-e30ef739f32c',
                        senderNumber: 919876543210,
                      },
                      {
                        contactNumber: 919876543211,
                        date: '2017-03-12T12:30:00Z',
                        event: 'error',
                        messageId: '23befbae-1505-47a8-bd27-e30ef739f32c',
                        reason: 'error reason',
                        senderNumber: 919876543210,
                      },
                      {
                        contactNumber: 919876543211,
                        date: '2017-03-12T12:30:00Z',
                        event: 'soft-bounce',
                        messageId: '23befbae-1505-47a8-bd27-e30ef739f32c',
                        reason: 'invalid whatsapp contact',
                        senderNumber: 919876543210,
                      },
                      {
                        body: 'body only in case of text reply & url will be empty',
                        contactNumber: 919876543211,
                        date: '2017-03-12T12:30:00Z',
                        event: 'reply',
                        mediaUrl: 'media url only in case media reply & body will be empty',
                        messageId: '23befbae-1505-47a8-bd27-e30ef739f32c',
                        senderNumber: 919876543210,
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
                        body: z
                          .string()
                          .meta({
                            description:
                              'Text of the reply (will be there only in case of `reply` event with text)',
                            examples: ['Hi! I am a reply'],
                          })
                          .exactOptional(),
                        contactNumber: z
                          .string()
                          .meta({
                            description: 'WhatsApp Number with country code. Example, 85264318721',
                            examples: [919876543210],
                          }),
                        date: z
                          .string()
                          .meta({
                            description: 'UTC date-time on which the event has been generated',
                            examples: ['2017-03-12T12:30:00Z'],
                          }),
                        event: z
                          .enum([
                            'sent',
                            'delivered',
                            'read',
                            'error',
                            'unsubscribe',
                            'reply',
                            'soft-bounce',
                          ])
                          .meta({ description: 'Event which occurred', examples: ['delivered'] }),
                        mediaUrl: z
                          .url()
                          .meta({
                            description:
                              'Url of the media reply (will be there only in case of `reply` event with media)',
                            examples: ['https://example.com/media.png'],
                          })
                          .exactOptional(),
                        messageId: z
                          .string()
                          .meta({
                            description: 'Message ID which generated the event',
                            examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                          }),
                        reason: z
                          .string()
                          .meta({
                            description:
                              'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
                            examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                          })
                          .exactOptional(),
                        senderNumber: z
                          .string()
                          .meta({
                            description: 'WhatsApp Number with country code. Example, 85264318721',
                            examples: [919876543210],
                          }),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'WhatsApp events report',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get all your WhatsApp activity (unaggregated events)',
      tags: ['Transactional WhatsApp'],
    }),
    validator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(10000n)).default(2500n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        contactNumber: z.string().exactOptional(),
        event: z
          .enum(['sent', 'delivered', 'read', 'error', 'unsubscribe', 'reply', 'soft-bounce'])
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
