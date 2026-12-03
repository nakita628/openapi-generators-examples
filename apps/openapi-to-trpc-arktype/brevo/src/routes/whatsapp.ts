import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const whatsappRouter = t.router({
  postWhatsappSendMessage: t.procedure
    .input(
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
    )
    .output(type({ messageId: type('string.uuid.v4').describe('messageId of sent message') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhatsappStatisticsEvents: t.procedure
    .input(
      type({
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'startDate?': 'string',
        'endDate?': 'string',
        'days?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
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
    )
    .output(
      type({
        'events?': type(
          type({
            'body?': type('string').describe(
              'Text of the reply (will be there only in case of `reply` event with text)',
            ),
            contactNumber: type('string').describe(
              'WhatsApp Number with country code. Example, 85264318721',
            ),
            date: type('string').describe('UTC date-time on which the event has been generated'),
            event: type(
              "'sent' | 'delivered' | 'read' | 'error' | 'unsubscribe' | 'reply' | 'soft-bounce'",
            ).describe('Event which occurred'),
            'mediaUrl?': type('string.url').describe(
              'Url of the media reply (will be there only in case of `reply` event with media)',
            ),
            messageId: type('string').describe('Message ID which generated the event'),
            'reason?': type('string').describe(
              'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
            ),
            senderNumber: type('string').describe(
              'WhatsApp Number with country code. Example, 85264318721',
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
