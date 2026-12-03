import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const smsCampaignsRouter = t.router({
  getSmsCampaigns: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsCampaignsPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'Your campaign message.' }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
          list_id: Schema.Number.annotate({ description: 'Your list id.' }),
          name: Schema.String.annotate({ description: 'Your campaign name.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              body: '(First Name), this is your new campaign message.',
              from: '+61353787448',
              list_id: 428,
              name: 'My Campaign 1',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'Your campaign message.' }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
          list_id: Schema.Number.annotate({ description: 'Your list id.' }),
          name: Schema.String.annotate({ description: 'Your campaign name.' }),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          url_to_shorten: Schema.String.annotate({
            description:
              'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              body: 'This is my new campaign message. Visit this url: smsg.us/xxxxx',
              from: '+61353787448',
              list_id: 428,
              name: 'My Campaign 1',
              schedule: 1444821615,
              url_to_shorten: 'http://yourdomain.com/',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignIdLinkExportFilenameFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaign_id: Schema.Number, filename: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignIdLinkStatistics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignIdLinkTracking: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsSmsCampaignId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sms_campaign_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsSmsCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sms_campaign_id: Schema.Number,
          body: Schema.String.annotate({ description: 'Your campaign message.' }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
          list_id: Schema.Number.annotate({ description: 'Your list id.' }),
          name: Schema.String.annotate({ description: 'Your campaign name.' }),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsSmsCampaignIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sms_campaign_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
