import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const emailCampaignsRouter = t.router({
  getEmailCampaigns: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmailCampaignsPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_email_address_id: Schema.Number.annotate({
            description: 'The allowed email address id.',
          }),
          from_name: Schema.String.annotate({
            description: 'The name that will appear on the email.',
          }),
          list_id: Schema.Number.annotate({ description: 'The list id you want to access.' }),
          name: Schema.String.annotate({ description: 'The name of the sender.' }),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          subject: Schema.String.annotate({ description: 'The subject of the email campaign.' }),
          template_id: Schema.Number.annotate({ description: 'The template id you want to use.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailCampaignsSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_email_address_id: Schema.Number.annotate({
            description: 'The allowed email address id.',
          }),
          from_name: Schema.String.annotate({
            description: 'The name that will appear on the email.',
          }),
          list_id: Schema.Number.annotate({ description: 'The list id you want to access.' }),
          name: Schema.String.annotate({ description: 'The name of the sender.' }),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          subject: Schema.String.annotate({ description: 'The subject of the email campaign.' }),
          template_id: Schema.Number.annotate({ description: 'The template id you want to use.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailCampaignsCampaignIdHistory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailCampaignsEmailCampaignId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email_campaign_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailCampaignsEmailCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_campaign_id: Schema.Number,
          from_email_address_id: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The allowed email address id.' }),
          ),
          from_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name that will appear on the email.' }),
          ),
          list_id: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The list id you want to access.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the sender.' }),
          ),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({ description: 'The subject of the email campaign.' }),
          ),
          template_id: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The template id you want to use.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailCampaignsEmailCampaignIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email_campaign_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
