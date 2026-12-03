import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const inboundRouter = t.router({
  getInboundEvents: t.procedure
    .input(
      type({
        'sender?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
      }),
    )
    .output(
      type({
        'events?': type(
          type({
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date when email was received on SMTP relay'),
            recipient: type('string.email').describe('Recipient’s email address'),
            sender: type('string.email').describe('Sender’s email address'),
            uuid: type('string.uuid').describe('UUID that can be used to fetch additional data'),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundEventsUuid: t.procedure
    .input(type({ uuid: 'string' }))
    .output(
      type({
        'attachments?': type(
          type({
            'contentId?': type('string').describe(
              'value of the Content-ID header of the attachment.',
            ),
            'contentLength?': type('number.integer').describe('size of the attachment in bytes'),
            'contentType?': type('string').describe(
              'value of the Content-Type header of the attachment',
            ),
            'name?': type('string').describe(
              'filename specified in the Content-Disposition header of the attachment',
            ),
          }),
        )
          .array()
          .describe(
            'List of attachments of the email. This will be present only after the processing is done.',
          ),
        'deliveredAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Date when email was delivered successfully to the client’s webhook'),
        'logs?': type(
          type({
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date of the event'),
            'type?': type(
              "'received' | 'processed' | 'webhookFailed' | 'webhookDelivered'",
            ).describe('Type of the event'),
          }),
        )
          .array()
          .describe(
            'List of events/logs that describe the lifecycle of the email on the Brevo platform',
          ),
        'messageId?': type('string').describe(
          'Value of the Message-ID header. This will be present only after the processing is done.',
        ),
        'receivedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date when email was received on SMTP relay'),
        'recipient?': type('string.email').describe('Recipient’s email address'),
        'sender?': type('string.email').describe('Sender’s email address'),
        'subject?': type('string').describe(
          'Value of the Subject header. This will be present only after the processing is done.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundAttachmentsDownloadToken: t.procedure
    .input(type({ downloadToken: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
