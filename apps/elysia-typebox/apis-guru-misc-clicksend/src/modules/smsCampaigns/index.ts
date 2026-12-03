import { Elysia, t } from 'elysia'
import { SmsCampaignsModel } from './model'

export const smsCampaigns = new Elysia()
  .get('/sms-campaigns', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Get list of SMS Campaigns',
      operationId: 'Get list of SMS Campaigns',
    },
  })
  .post('/sms-campaigns/price', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmsCampaignsModel.CalculatePriceForSMSCampaignBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Calculate Price for SMS Campaign',
      operationId: 'Calculate Price for SMS Campaign',
    },
  })
  .post('/sms-campaigns/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmsCampaignsModel.UseShortURLBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Use Short URL',
      description:
        'This is functionally identical to the **POST /sms-campaigns/send** endpoint, other than adding the `smsg.us/xxxxx` string to the message body additional `url_to_shorten` parameter.',
      operationId: 'Use Short URL',
    },
  })
  .get('/sms-campaigns/:sms_campaign_id/link-export?filename=:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsCampaignsModel.LinkTrackingExportParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Link Tracking Export',
      description: 'Compile all link tracking for the specified campaign into a CSV for download.',
      operationId: 'Link Tracking Export',
    },
  })
  .get('/sms-campaigns/:sms_campaign_id/link-statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsCampaignsModel.LinkStatisticsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Link Statistics',
      description:
        "Get the breakdown of statistics for your campaign. Note that the returned values vary depending on your specific customers' interaction, so it's not safe to assume a value will always be specified.",
      operationId: 'Link Statistics',
    },
  })
  .get('/sms-campaigns/:sms_campaign_id/link-tracking', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsCampaignsModel.LinkTrackingParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Link Tracking',
      description:
        "This endpoint gives you a paginated overview of all the links in a particular campaign, and who has and hasn't visited them.",
      operationId: 'Link Tracking',
    },
  })
  .get('/sms-campaigns/:sms_campaign_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsCampaignsModel.GetSMSCampaignParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Get SMS Campaign',
      operationId: 'Get SMS Campaign',
    },
  })
  .put('/sms-campaigns/:sms_campaign_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SmsCampaignsModel.UpdateAnSMSCampaignParams,
    body: SmsCampaignsModel.UpdateAnSMSCampaignBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Update an SMS Campaign',
      operationId: 'Update an SMS Campaign',
    },
  })
  .put('/sms-campaigns/:sms_campaign_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmsCampaignsModel.CancelAnSMSCampaignParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Cancel an SMS Campaign',
      operationId: 'Cancel an SMS Campaign',
    },
  })
