import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const voiceRouter = t.router({
  putVoiceCancelAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVoiceHistoryExportFilenameFilename: t.procedure
    .input(type({ filename: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceHistoryDateFromDateFromDateToDateTo: t.procedure
    .input(type({ date_from: 'string', date_to: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceLang: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVoicePrice: t.procedure
    .input(
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('The country of the recipient.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'lang?': type('string').describe(
          'au (string, required) - See section on available languages.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        'require_input?': type('number').describe(
          'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
        ),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
        voice: type('string').describe("Either 'female' or 'male'."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVoiceReceipts: t.procedure
    .input(
      type({
        url: type('string').describe(
          "Your URL if using the push option or 'poll' if using the pull option.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceReceiptsReadDateBeforeDateBefore: t.procedure
    .input(type({ date_before: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceReceiptsMessageId: t.procedure.input(type({ message_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVoiceSend: t.procedure
    .input(
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('The country of the recipient.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'lang?': type('string').describe(
          'au (string, required) - See section on available languages.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
        ),
        'machine_detection?': type('number').describe(
          'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
        ),
        'require_input?': type('number').describe(
          'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
        ),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
        voice: type('string').describe("Either 'female' or 'male'."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceMessageIdCancel: t.procedure.input(type({ message_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
