import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const mmsRouter = t.router({
  putMmsCancelAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMmsHistoryExportFilenameFilename: t.procedure.input(type({ filename: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateTo: t.procedure
    .input(type({ q: 'string', order_by: 'string', date_from: 'string', date_to: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMmsPrice: t.procedure
    .input(
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        'from_email?': type('string').describe(
          'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        media_file: type('string').describe('Media file you want to send.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        subject: type('string').describe('Subject line. Maximum 20 characters.'),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMmsReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMmsReceiptsRead: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMmsReceiptsMessageId: t.procedure.input(type({ message_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMmsSend: t.procedure
    .input(
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'from?': type('string').describe(
          'The number to send from. Either leave blank or use a ClickSend number only.',
        ),
        'from_email?': type('string').describe(
          'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        media_file: type('string').describe('Media file you want to send.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        subject: type('string').describe('Subject line. Maximum 20 characters.'),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMmsMessageIdCancel: t.procedure.input(type({ message_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
