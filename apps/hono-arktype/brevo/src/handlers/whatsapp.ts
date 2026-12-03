import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const whatsappHandler = new Hono()
  .post(
    '/whatsapp/sendMessage',
    sValidator(
      'json',
      type(
        type({
          contactNumbers: type(
            type('string').describe('WhatsApp Number with country code. Example, 85264318721'),
          )
            .array()
            .describe('List of phone numbers of the contacts'),
          'params?': type({}).describe(
            'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
          ),
          senderNumber: type('string').describe(
            'WhatsApp Number with country code. Example, 85264318721',
          ),
          templateId: type('number.integer').describe('ID of the template to send'),
        }),
      ).or(
        type({
          contactNumbers: type(
            type('string').describe('WhatsApp Number with country code. Example, 85264318721'),
          )
            .array()
            .describe('List of phone numbers of the contacts'),
          senderNumber: type('string').describe(
            'WhatsApp Number with country code. Example, 85264318721',
          ),
          text: type('string').describe(
            'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsapp/statistics/events',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startDate?': 'string',
        'endDate?': 'string',
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'contactNumber?': 'string',
        'event?':
          "'sent' | 'delivered' | 'read' | 'error' | 'unsubscribe' | 'reply' | 'soft-bounce'",
        'sort?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
