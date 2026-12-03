import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const whatsappHandler = new Hono()
  .post(
    '/whatsapp/sendMessage',
    sValidator(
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
    sValidator(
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
