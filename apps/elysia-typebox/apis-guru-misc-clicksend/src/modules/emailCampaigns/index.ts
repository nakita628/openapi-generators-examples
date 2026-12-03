import { Elysia, t } from 'elysia'
import { EmailCampaignsModel } from './model'

export const emailCampaigns = new Elysia()
  .get('/email-campaigns', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Get All Email Campaigns',
      operationId: 'Get All Email Campaigns',
    },
  })
  .post('/email-campaigns/price', ({ body }) => { throw new Error('Not implemented') }, {
    body: EmailCampaignsModel.CalculatePriceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Calculate Price',
      operationId: 'Calculate Price',
    },
  })
  .post('/email-campaigns/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: EmailCampaignsModel.CreateEmailCampaignBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Create Email Campaign',
      operationId: 'Create Email Campaign',
    },
  })
  .get('/email-campaigns/:email_campaign_id/history', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailCampaignsModel.GetSpecificEmailCampaignHistoryParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Get Specific Email Campaign History',
      operationId: 'Get Specific Email Campaign History',
    },
  })
  .get('/email-campaigns/:email_campaign_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailCampaignsModel.GetSpecificEmailCampaignParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Get Specific Email Campaign',
      operationId: 'Get Specific Email Campaign',
    },
  })
  .put('/email-campaigns/:email_campaign_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmailCampaignsModel.UpdateEmailCampaignParams,
    body: EmailCampaignsModel.UpdateEmailCampaignBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Update Email Campaign',
      operationId: 'Update Email Campaign',
    },
  })
  .put('/email-campaigns/:email_campaign_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailCampaignsModel.CancelEmailCampaignParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Email Marketing'],
      summary: 'Cancel Email Campaign',
      operationId: 'Cancel Email Campaign',
    },
  })
