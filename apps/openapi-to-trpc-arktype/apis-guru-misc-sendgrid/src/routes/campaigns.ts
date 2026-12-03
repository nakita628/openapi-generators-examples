import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CampaignRequestSchema, CampaignResponseSchema } from '../components'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaigns: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(type({ 'result?': type(CampaignResponseSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaigns: t.procedure
    .input(CampaignRequestSchema)
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsCampaignId: t.procedure
    .input(type({ campaign_id: 'number.integer' }))
    .output(
      type({
        'categories?': 'string[]',
        'custom_unsubscribe_url?': 'string',
        'html_content?': 'string',
        'id?': 'number.integer',
        'ip_pool?': 'string',
        'list_ids?': 'number.integer[]',
        'plain_content?': 'string',
        'segment_ids?': 'number.integer[]',
        'sender_id?': 'number.integer',
        'status?': 'string',
        'subject?': 'string',
        'suppression_group_id?': 'number.integer',
        'title?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsCampaignId: t.procedure
    .input(type({ campaign_id: 'number.integer' }))
    .output(type('unknown | null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsCampaignId: t.procedure
    .input(
      type({
        campaign_id: 'number.integer',
        categories: type('string[]').describe('The categories you want to tag on this campaign.'),
        html_content: type('string').describe('The HTML content of this campaign.'),
        plain_content: type('string').describe('The plain content of this campaign.'),
        subject: type('string').describe('The subject line for your campaign.'),
        title: type('string').describe('The title of the campaign.'),
      }),
    )
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsCampaignIdSchedules: t.procedure
    .input(type({ campaign_id: 'number.integer' }))
    .output(
      type({
        send_at: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCampaignIdSchedules: t.procedure
    .input(
      type({
        campaign_id: 'number.integer',
        send_at: type('number.integer').describe(
          'The unix timestamp for the date and time you would like your campaign to be sent out.',
        ),
      }),
    )
    .output(
      type({
        id: type('number.integer').describe('The campaign ID.'),
        send_at: type('number.integer').describe(
          'The date time you scheduled your campaign to be sent.',
        ),
        status: type("'Scheduled'").describe('The status of your campaign.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsCampaignIdSchedules: t.procedure
    .input(type({ campaign_id: 'number.integer' }))
    .output(type('unknown | null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsCampaignIdSchedules: t.procedure
    .input(
      type({
        campaign_id: 'number.integer',
        send_at: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        id: type('number.integer').describe('The campaign ID'),
        send_at: type('number.integer').describe('The unix timestamp to send the campaign.'),
        status: type('string').describe('The status of the schedule.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCampaignIdSchedulesNow: t.procedure
    .input(type({ campaign_id: 'number.integer' }))
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        status: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCampaignIdSchedulesTest: t.procedure
    .input(
      type({
        campaign_id: 'number.integer',
        to: type('string.email').describe(
          'The email address that should receive the test campaign.',
        ),
      }),
    )
    .output(type({ to: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
