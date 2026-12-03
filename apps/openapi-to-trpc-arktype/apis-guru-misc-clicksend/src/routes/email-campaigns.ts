import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const emailCampaignsRouter = t.router({
  getEmailCampaigns: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmailCampaignsPrice: t.procedure
    .input(
      type({
        from_email_address_id: type('number').describe('The allowed email address id.'),
        from_name: type('string').describe('The name that will appear on the email.'),
        list_id: type('number').describe('The list id you want to access.'),
        name: type('string').describe('The name of the sender.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        subject: type('string').describe('The subject of the email campaign.'),
        template_id: type('number').describe('The template id you want to use.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailCampaignsSend: t.procedure
    .input(
      type({
        from_email_address_id: type('number').describe('The allowed email address id.'),
        from_name: type('string').describe('The name that will appear on the email.'),
        list_id: type('number').describe('The list id you want to access.'),
        name: type('string').describe('The name of the sender.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        subject: type('string').describe('The subject of the email campaign.'),
        template_id: type('number').describe('The template id you want to use.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailCampaignsCampaignIdHistory: t.procedure
    .input(type({ campaign_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailCampaignsEmailCampaignId: t.procedure
    .input(type({ email_campaign_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailCampaignsEmailCampaignId: t.procedure
    .input(
      type({
        email_campaign_id: 'number',
        'from_email_address_id?': type('number').describe('The allowed email address id.'),
        'from_name?': type('string').describe('The name that will appear on the email.'),
        'list_id?': type('number').describe('The list id you want to access.'),
        'name?': type('string').describe('The name of the sender.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'subject?': type('string').describe('The subject of the email campaign.'),
        'template_id?': type('number').describe('The template id you want to use.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailCampaignsEmailCampaignIdCancel: t.procedure
    .input(type({ email_campaign_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
