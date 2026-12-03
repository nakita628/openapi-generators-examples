import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const faxRouter = t.router({
  getFaxHistoryExportFilenameFilename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_from: Schema.Number,
          date_to: Schema.Number,
          q: Schema.String,
          order_by: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'Recipient country.' }),
          ),
          custom_string: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          file_url: Schema.String.annotate({ description: 'Your URL to your PDF file.' }),
          from: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your sender id. Must be a valid fax number.' }),
          ),
          from_email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An email address where the reply should be emailed to.',
            }),
          ),
          list_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            }),
          ),
          messages: Schema.Array(Schema.Unknown).annotate({ description: 'Your messages.' }),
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
          to: Schema.String.annotate({
            description:
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              file_url:
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
              messages: [
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'will@smith.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111111',
                },
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'john@doe.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111122',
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
  getFaxReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFaxReceipts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({
            description: "Your URL if using the push option or 'poll' if using the pull option.",
          }),
        }).annotate({ jsonSchemaExamples: [{ url: 'http://yourdomain.com' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFaxReceiptsRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_before: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ date_before: 1441958441 }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxReceiptsMessageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'Recipient country.' }),
          ),
          custom_string: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          file_url: Schema.String.annotate({ description: 'Your URL to your PDF file.' }),
          from: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your sender id. Must be a valid fax number.' }),
          ),
          from_email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An email address where the reply should be emailed to.',
            }),
          ),
          list_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            }),
          ),
          messages: Schema.Array(Schema.Unknown).annotate({ description: 'Your messages.' }),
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
          to: Schema.String.annotate({
            description:
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              file_url:
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
              messages: [
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'will@smith.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111111',
                },
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'john@doe.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111122',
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
})
