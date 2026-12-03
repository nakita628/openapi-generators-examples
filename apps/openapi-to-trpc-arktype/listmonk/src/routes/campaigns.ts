import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CampaignAnalyticsCountSchema,
  CampaignRequestSchema,
  CampaignSchema,
  CampaignStatsSchema,
  CampaignUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaigns: t.procedure
    .input(
      type({
        'status?': type("'scheduled' | 'running' | 'paused' | 'cancelled'").array(),
        'no_body?': 'boolean',
        'page?': 'number.integer',
        'per_page?': type(type('number.integer').describe('Number of items to return per page')).or(
          type("'all'").describe('Return all results without pagination'),
        ),
        'tags?': 'string[]',
        'order?': "'ASC' | 'DESC'",
        'order_by?': "'name' | 'status' | 'created_at' | 'updated_at'",
        'query?': 'string',
      }),
    )
    .output(
      type({
        'data?': type({
          'results?': type(CampaignSchema).array(),
          'query?': 'string',
          'total?': 'number.integer',
          'per_page?': 'number.integer',
          'page?': 'number.integer',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaigns: t.procedure
    .input(CampaignRequestSchema)
    .output(type({ 'data?': CampaignUpdateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsId: t.procedure
    .input(type({ id: 'number.integer', 'no_body?': 'boolean' }))
    .output(type({ 'data?': CampaignSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCampaignsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': 'string',
        'subject?': 'string',
        'lists?': 'number[]',
        'from_email?': 'string',
        'content_type?': 'string',
        'messenger?': 'string',
        'type?': 'string',
        'tags?': 'string[]',
        'send_later?': 'boolean',
        'send_at?': type({ 'headers?': type(type({})).array(), 'template_id?': 'number' }),
      }),
    )
    .output(type({ 'data?': CampaignUpdateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsRunningStats: t.procedure
    .input(type({ campaign_id: 'number' }))
    .output(type({ 'data?': type(CampaignStatsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsAnalyticsType: t.procedure
    .input(
      type({
        type: "'links' | 'views' | 'clicks' | 'bounces'",
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: 'string',
        id: 'string',
      }),
    )
    .output(type({ 'data?': type(CampaignAnalyticsCountSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsIdPreview: t.procedure.input(type({ id: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCampaignsIdPreview: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCampaignsIdText: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCampaignsIdStatus: t.procedure
    .input(
      type({ id: 'number.integer', 'status?': "'scheduled' | 'running' | 'paused' | 'cancelled'" }),
    )
    .output(type({ 'data?': CampaignSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCampaignsIdArchive: t.procedure
    .input(
      type({
        id: 'number.integer',
        'archive?': 'boolean',
        'archive_template_id?': 'number.integer',
        'archive_meta?': type({}),
      }),
    )
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdContent: t.procedure
    .input(
      type({
        id: 'number.integer',
        'created_at?': 'string',
        'updated_at?': 'string',
        'CampaignID?': 'number.integer',
        'views?': 'number.integer',
        'clicks?': 'number.integer',
        'lists?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
        'started_at?': 'string',
        'to_send?': 'number.integer',
        'sent?': 'number.integer',
        'uuid?': 'string',
        'type?': "'regular' | 'optin'",
        'name?': 'string',
        'subject?': 'string',
        'from_email?': 'string',
        'body?': 'string',
        'send_at?': 'string',
        'status?': 'string',
        'content_type?': "'richtext' | 'html' | 'markdown' | 'plain'",
        'tags?': 'string[]',
        'template_id?': 'number.integer',
        'messenger?': 'string',
        'from?': 'string',
        'to?': 'string',
      }),
    )
    .output(type({ 'data?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsIdTest: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': 'string',
        'subject?': 'string',
        'lists?': 'number[]',
        'from_email?': 'string',
        'content_type?': 'string',
        'messenger?': 'string',
        'type?': 'string',
        'tags?': 'string[]',
        'send_later?': 'boolean',
        'send_at?': type({ 'headers?': type(type({})).array(), 'template_id?': 'number' }),
      }),
    )
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
