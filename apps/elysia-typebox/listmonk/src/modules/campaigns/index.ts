import { Elysia, t } from 'elysia'
import {
  CampaignSchema,
  CampaignAnalyticsCountSchema,
  CampaignContentRequestSchema,
  CampaignRequestSchema,
  CampaignStatsSchema,
  CampaignUpdateSchema,
} from '../../components/schemas'
import { CampaignsModel } from './model'

export const campaigns = new Elysia()
  .model({
    Campaign: CampaignSchema,
    CampaignAnalyticsCount: CampaignAnalyticsCountSchema,
    CampaignContentRequest: CampaignContentRequestSchema,
    CampaignRequest: CampaignRequestSchema,
    CampaignStats: CampaignStatsSchema,
    CampaignUpdate: CampaignUpdateSchema,
  })
  .get('/campaigns', ({ query }) => { throw new Error('Not implemented') }, {
    query: CampaignsModel.getCampaignsQuery,
    response: { 200: CampaignsModel.getCampaignsResponse200 },
    detail: {
      tags: ['Campaigns'],
      description: 'handles retrieval of campaigns',
      operationId: 'getCampaigns',
    },
  })
  .post('/campaigns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CampaignRequest',
    response: { 200: CampaignsModel.createCampaignResponse200 },
    detail: {
      tags: ['Campaigns'],
      description: 'handles campaign creation',
      operationId: 'createCampaign',
    },
  })
  .get('/campaigns/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.getCampaignByIdParams,
    query: CampaignsModel.getCampaignByIdQuery,
    response: { 200: CampaignsModel.getCampaignByIdResponse200 },
    detail: {
      tags: ['Campaigns'],
      description: 'handles retrieval of campaigns.',
      operationId: 'getCampaignById',
    },
  })
  .put('/campaigns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.updateCampaignByIdParams,
    body: 'CampaignRequest',
    response: { 200: CampaignsModel.updateCampaignByIdResponse200 },
    detail: {
      tags: ['Campaigns'],
      description: 'handle updation of campaign',
      operationId: 'updateCampaignById',
    },
  })
  .delete('/campaigns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.deleteCampaignByIdParams,
    response: { 200: CampaignsModel.deleteCampaignByIdResponse200 },
    detail: {
      tags: ['Campaigns'],
      description: 'deletes specified campaign',
      operationId: 'deleteCampaignById',
    },
  })
  .get('/campaigns/running/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: CampaignsModel.getRunningCampaignStatsQuery,
    response: { 200: CampaignsModel.getRunningCampaignStatsResponse200 },
    detail: {
      tags: ['Campaigns'],
      description: 'returns stats of a given set of campaign IDs.',
      operationId: 'getRunningCampaignStats',
    },
  })
  .get('/campaigns/analytics/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.getCampaignAnalyticsParams,
    query: CampaignsModel.getCampaignAnalyticsQuery,
    response: { 200: CampaignsModel.getCampaignAnalyticsResponse200 },
    detail: {
      tags: ['Campaigns'],
      description: 'retrieves view counts for a campaign.',
      operationId: 'getCampaignAnalytics',
    },
  })
  .get('/campaigns/:id/preview', ({ params }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.previewCampaignByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Campaigns'],
      description: 'renders the HTML preview of a campaign body',
      operationId: 'previewCampaignById',
    },
  })
  .post('/campaigns/:id/preview', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.updatePreviewCampaignByIdParams,
    body: CampaignsModel.updatePreviewCampaignByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Campaigns'],
      description: 'renders the HTML preview of a campaign body',
      operationId: 'updatePreviewCampaignById',
    },
  })
  .post('/campaigns/:id/text', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.previewCampaignTextByIdParams,
    body: CampaignsModel.previewCampaignTextByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Campaigns'],
      description: 'renders the HTML preview of a campaign body',
      operationId: 'previewCampaignTextById',
    },
  })
  .put('/campaigns/:id/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.updateCampaignStatusByIdParams,
    body: CampaignsModel.updateCampaignStatusByIdBody,
    response: { 200: CampaignsModel.updateCampaignStatusByIdResponse200 },
    detail: {
      tags: ['Campaigns'],
      description: 'handles campaign status modification',
      operationId: 'updateCampaignStatusById',
    },
  })
  .put('/campaigns/:id/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.updateCampaignArchiveByIdParams,
    body: CampaignsModel.updateCampaignArchiveByIdBody,
    response: { 200: CampaignsModel.updateCampaignArchiveByIdResponse200 },
    detail: {
      tags: ['Campaigns'],
      description: 'handles campaign status modification',
      operationId: 'updateCampaignArchiveById',
    },
  })
  .post('/campaigns/:id/content', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.createCampaignContentByIdParams,
    body: 'CampaignContentRequest',
    response: { 200: CampaignsModel.createCampaignContentByIdResponse200 },
    detail: {
      tags: ['Campaigns'],
      description: 'handles campaign content (body) format conversions.',
      operationId: 'createCampaignContentById',
    },
  })
  .post('/campaigns/:id/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.testCampaignByIdParams,
    body: 'CampaignRequest',
    response: { 200: CampaignsModel.testCampaignByIdResponse200 },
    detail: {
      tags: ['Campaigns'],
      description: 'handles sending of campaign message to arbitrary subscribers for testing',
      operationId: 'testCampaignById',
    },
  })
