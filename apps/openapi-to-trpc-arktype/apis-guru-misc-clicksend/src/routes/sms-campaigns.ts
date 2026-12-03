import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const smsCampaignsRouter = t.router({
  getSmsCampaigns: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSmsCampaignsPrice: t.procedure
    .input(
      type({
        body: type('string').describe('Your campaign message.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        list_id: type('number').describe('Your list id.'),
        name: type('string').describe('Your campaign name.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsSend: t.procedure
    .input(
      type({
        body: type('string').describe('Your campaign message.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        list_id: type('number').describe('Your list id.'),
        name: type('string').describe('Your campaign name.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        url_to_shorten: type('string').describe(
          'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignIdLinkExportFilenameFilename: t.procedure
    .input(type({ campaign_id: 'number', filename: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignIdLinkStatistics: t.procedure
    .input(type({ campaign_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignIdLinkTracking: t.procedure
    .input(type({ campaign_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsSmsCampaignId: t.procedure.input(type({ sms_campaign_id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSmsCampaignsSmsCampaignId: t.procedure
    .input(
      type({
        sms_campaign_id: 'number',
        body: type('string').describe('Your campaign message.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        list_id: type('number').describe('Your list id.'),
        name: type('string').describe('Your campaign name.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsSmsCampaignIdCancel: t.procedure
    .input(type({ sms_campaign_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
