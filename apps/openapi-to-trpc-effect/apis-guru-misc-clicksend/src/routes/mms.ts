import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const mmsRouter = t.router({
  putMmsCancelAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMmsHistoryExportFilenameFilename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          order_by: Schema.String,
          date_from: Schema.String,
          date_to: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMmsPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'Your message.' }),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'Recipient country.' }),
          ),
          custom_string: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
          from_email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
            }),
          ),
          list_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            }),
          ),
          media_file: Schema.String.annotate({ description: 'Media file you want to send.' }),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
            }),
          ),
          subject: Schema.String.annotate({ description: 'Subject line. Maximum 20 characters.' }),
          to: Schema.String.annotate({
            description:
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              media_file: 'http://yourdomain.com/tpLaX6A.gif',
              messages: [
                {
                  body: 'This is a test body with special character: 英',
                  country: 'AU',
                  from: 'test',
                  source: 'php',
                  subject: 'This is a subject',
                  to: '+61437111222',
                },
              ],
            },
          ],
        }),
      ),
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
  getMmsReceiptsMessageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMmsSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'Your message.' }),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'Recipient country.' }),
          ),
          custom_string: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The number to send from. Either leave blank or use a ClickSend number only.',
            }),
          ),
          from_email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
            }),
          ),
          list_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            }),
          ),
          media_file: Schema.String.annotate({ description: 'Media file you want to send.' }),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
            }),
          ),
          subject: Schema.String.annotate({ description: 'Subject line. Maximum 20 characters.' }),
          to: Schema.String.annotate({
            description:
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              media_file: 'http://yourdomain.com/tpLaX6A.gif',
              messages: [
                {
                  body: 'This is a test body with special character: 英',
                  country: 'AU',
                  from: 'test',
                  source: 'php',
                  subject: 'This is a subject',
                  to: '+61437111222',
                },
              ],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMmsMessageIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
