import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messageId: Schema.String.check(Schema.isUUID(4)).annotate({
                      description: 'messageId of sent message',
                      jsonSchemaExamples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            contactNumbers: Schema.Array(
              Schema.String.annotate({
                description: 'WhatsApp Number with country code. Example, 85264318721',
                jsonSchemaExamples: [919876543210],
              }),
            ).annotate({ description: 'List of phone numbers of the contacts' }),
            params: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
                jsonSchemaExamples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
              }),
            ),
            senderNumber: Schema.String.annotate({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              jsonSchemaExamples: [919876543210],
            }),
            templateId: Schema.Number.check(Schema.isInt()).annotate({
              description: 'ID of the template to send',
              jsonSchemaExamples: [123],
            }),
          }),
          Schema.Struct({
            contactNumbers: Schema.Array(
              Schema.String.annotate({
                description: 'WhatsApp Number with country code. Example, 85264318721',
                jsonSchemaExamples: [919876543210],
              }),
            ).annotate({ description: 'List of phone numbers of the contacts' }),
            senderNumber: Schema.String.annotate({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              jsonSchemaExamples: [919876543210],
            }),
            text: Schema.String.annotate({
              description:
                'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
              jsonSchemaExamples: ['Hi! There i am a message'],
            }),
          }),
        ]),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    events: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          body: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Text of the reply (will be there only in case of `reply` event with text)',
                              jsonSchemaExamples: ['Hi! I am a reply'],
                            }),
                          ),
                          contactNumber: Schema.String.annotate({
                            description: 'WhatsApp Number with country code. Example, 85264318721',
                            jsonSchemaExamples: [919876543210],
                          }),
                          date: Schema.String.annotate({
                            description: 'UTC date-time on which the event has been generated',
                            jsonSchemaExamples: ['2017-03-12T12:30:00Z'],
                          }),
                          event: Schema.Literals([
                            'sent',
                            'delivered',
                            'read',
                            'error',
                            'unsubscribe',
                            'reply',
                            'soft-bounce',
                          ]).annotate({
                            description: 'Event which occurred',
                            jsonSchemaExamples: ['delivered'],
                          }),
                          mediaUrl: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'Url of the media reply (will be there only in case of `reply` event with media)',
                              jsonSchemaExamples: ['https://example.com/media.png'],
                            }),
                          ),
                          messageId: Schema.String.annotate({
                            description: 'Message ID which generated the event',
                            jsonSchemaExamples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                          }),
                          reason: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
                              jsonSchemaExamples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                            }),
                          ),
                          senderNumber: Schema.String.annotate({
                            description: 'WhatsApp Number with country code. Example, 85264318721',
                            jsonSchemaExamples: [919876543210],
                          }),
                        }),
                      ),
                    ),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(10000n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(2500n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          contactNumber: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(
            Schema.Literals([
              'sent',
              'delivered',
              'read',
              'error',
              'unsubscribe',
              'reply',
              'soft-bounce',
            ]),
          ),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
