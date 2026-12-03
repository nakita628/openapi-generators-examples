import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelResponse } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    messageId: Type.String({
                      description: 'messageId of sent message',
                      examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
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
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            contactNumbers: Type.Array(
              Type.String({
                description: 'WhatsApp Number with country code. Example, 85264318721',
                examples: [919876543210],
              }),
              { description: 'List of phone numbers of the contacts' },
            ),
            params: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
                  examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
                },
              ),
            ),
            senderNumber: Type.String({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              examples: [919876543210],
            }),
            templateId: Type.Integer({
              description: 'ID of the template to send',
              examples: [123],
            }),
          }),
          Type.Object({
            contactNumbers: Type.Array(
              Type.String({
                description: 'WhatsApp Number with country code. Example, 85264318721',
                examples: [919876543210],
              }),
              { description: 'List of phone numbers of the contacts' },
            ),
            senderNumber: Type.String({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              examples: [919876543210],
            }),
            text: Type.String({
              description:
                'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
              examples: ['Hi! There i am a message'],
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
                toStandardSchemaV1(
                  Type.Object({
                    events: Type.Optional(
                      Type.Array(
                        Type.Object({
                          body: Type.Optional(
                            Type.String({
                              description:
                                'Text of the reply (will be there only in case of `reply` event with text)',
                              examples: ['Hi! I am a reply'],
                            }),
                          ),
                          contactNumber: Type.String({
                            description: 'WhatsApp Number with country code. Example, 85264318721',
                            examples: [919876543210],
                          }),
                          date: Type.String({
                            description: 'UTC date-time on which the event has been generated',
                            examples: ['2017-03-12T12:30:00Z'],
                          }),
                          event: Type.Union(
                            [
                              Type.Literal('sent'),
                              Type.Literal('delivered'),
                              Type.Literal('read'),
                              Type.Literal('error'),
                              Type.Literal('unsubscribe'),
                              Type.Literal('reply'),
                              Type.Literal('soft-bounce'),
                            ],
                            { description: 'Event which occurred', examples: ['delivered'] },
                          ),
                          mediaUrl: Type.Optional(
                            Type.String({
                              description:
                                'Url of the media reply (will be there only in case of `reply` event with media)',
                              examples: ['https://example.com/media.png'],
                            }),
                          ),
                          messageId: Type.String({
                            description: 'Message ID which generated the event',
                            examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                          }),
                          reason: Type.Optional(
                            Type.String({
                              description:
                                'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
                              examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                            }),
                          ),
                          senderNumber: Type.String({
                            description: 'WhatsApp Number with country code. Example, 85264318721',
                            examples: [919876543210],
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2500' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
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
          startDate: Type.Optional(Type.String()),
          endDate: Type.Optional(Type.String()),
          days: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          contactNumber: Type.Optional(Type.String()),
          event: Type.Optional(
            Type.Union([
              Type.Literal('sent'),
              Type.Literal('delivered'),
              Type.Literal('read'),
              Type.Literal('error'),
              Type.Literal('unsubscribe'),
              Type.Literal('reply'),
              Type.Literal('soft-bounce'),
            ]),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
