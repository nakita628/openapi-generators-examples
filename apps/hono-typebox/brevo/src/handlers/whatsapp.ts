import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const whatsappHandler = new Hono()
  .post(
    '/whatsapp/sendMessage',
    tbValidator(
      'json',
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
          templateId: Type.Integer({ description: 'ID of the template to send', examples: [123] }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsapp/statistics/events',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
