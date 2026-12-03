import { Elysia } from 'elysia'
import {
  CampaignRequestSchema,
  CampaignResponseSchema,
  GlobalErrorResponseSchemaSchema,
} from '../../components/schemas'
import { CampaignsModel } from './model'

export const campaigns = new Elysia()
  .model({
    CampaignRequest: CampaignRequestSchema,
    CampaignResponse: CampaignResponseSchema,
    GlobalErrorResponseSchema: GlobalErrorResponseSchemaSchema,
  })
  .get('/campaigns', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CampaignsModel.GET_campaignsQuery,
    headers: CampaignsModel.GET_campaignsHeaders,
    response: { 200: CampaignsModel.GET_campaignsResponse200 },
    detail: {
      tags: ['Campaigns API'],
      summary: 'Retrieve all Campaigns',
      description:
        '**This endpoint allows you to retrieve a list of all of your campaigns.**\n\nReturns campaigns in reverse order they were created (newest first).\n\nReturns an empty array if no campaigns exist.',
      operationId: 'GET_campaigns',
      security: [{ Authorization: [] }],
    },
  })
  .post('/campaigns', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CampaignsModel.POST_campaignsHeaders,
    body: 'CampaignRequest',
    response: {
      201: 'CampaignResponse',
      400: 'GlobalErrorResponseSchema',
      401: CampaignsModel.POST_campaignsResponse401,
    },
    detail: {
      tags: ['Campaigns API'],
      summary: 'Create a Campaign',
      description:
        '**This endpoint allows you to create a campaign.**\n\nIn order to send or schedule the campaign, you will be required to provide a subject, sender ID, content (we suggest both html and plain text), and at least one list or segment ID. This information is not required when you create a campaign.',
      operationId: 'POST_campaigns',
      security: [{ Authorization: [] }],
    },
  })
  .get('/campaigns/:campaign_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.GETCampaignsCampaignIdParams,
    headers: CampaignsModel.GETCampaignsCampaignIdHeaders,
    response: {
      200: CampaignsModel.GETCampaignsCampaignIdResponse200,
      401: CampaignsModel.GETCampaignsCampaignIdResponse401,
      404: CampaignsModel.GETCampaignsCampaignIdResponse404,
    },
    detail: {
      tags: ['Campaigns API'],
      summary: 'Retrieve a single campaign',
      description: '**This endpoint allows you to retrieve a specific campaign.**',
      operationId: 'GET_campaigns-campaign_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/campaigns/:campaign_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.DELETECampaignsCampaignIdParams,
    headers: CampaignsModel.DELETECampaignsCampaignIdHeaders,
    response: {
      204: CampaignsModel.DELETECampaignsCampaignIdResponse204,
      401: CampaignsModel.DELETECampaignsCampaignIdResponse401,
      404: CampaignsModel.DELETECampaignsCampaignIdResponse404,
    },
    detail: {
      tags: ['Campaigns API'],
      summary: 'Delete a Campaign',
      description: '**This endpoint allows you to delete a specific campaign.**',
      operationId: 'DELETE_campaigns-campaign_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/campaigns/:campaign_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.PATCHCampaignsCampaignIdParams,
    headers: CampaignsModel.PATCHCampaignsCampaignIdHeaders,
    body: CampaignsModel.PATCHCampaignsCampaignIdBody,
    response: {
      200: 'CampaignResponse',
      400: CampaignsModel.PATCHCampaignsCampaignIdResponse400,
      401: 'GlobalErrorResponseSchema',
      403: CampaignsModel.PATCHCampaignsCampaignIdResponse403,
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Campaigns API'],
      summary: 'Update a Campaign',
      description:
        "**This endpoint allows you to update a specific campaign.**\n\nThis is especially useful if you only set up the campaign using POST /campaigns, but didn't set many of the parameters.",
      operationId: 'PATCH_campaigns-campaign_id',
      security: [{ Authorization: [] }],
    },
  })
  .get('/campaigns/:campaign_id/schedules', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.GETCampaignsCampaignIdSchedulesParams,
    headers: CampaignsModel.GETCampaignsCampaignIdSchedulesHeaders,
    response: {
      200: CampaignsModel.GETCampaignsCampaignIdSchedulesResponse200,
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Campaigns API'],
      summary: 'View Scheduled Time of a Campaign',
      description:
        '**This endpoint allows you to retrieve the date and time that a campaign has been scheduled to be sent.**',
      operationId: 'GET_campaigns-campaign_id-schedules',
      security: [{ Authorization: [] }],
    },
  })
  .post('/campaigns/:campaign_id/schedules', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.POSTCampaignsCampaignIdSchedulesParams,
    headers: CampaignsModel.POSTCampaignsCampaignIdSchedulesHeaders,
    body: CampaignsModel.POSTCampaignsCampaignIdSchedulesBody,
    response: {
      201: CampaignsModel.POSTCampaignsCampaignIdSchedulesResponse201,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Campaigns API'],
      summary: 'Schedule a Campaign',
      description:
        "**This endpoint allows you to schedule a specific date and time for your campaign to be sent.**\n\nIf you have the flexibility, it's better to schedule mail for off-peak times. Most emails are scheduled and sent at the top of the hour or half hour. Scheduling email to avoid those times (for example, scheduling at 10:53) can result in lower deferral rates because it won't be going through our servers at the same times as everyone else's mail.",
      operationId: 'POST_campaigns-campaign_id-schedules',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/campaigns/:campaign_id/schedules', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.DELETECampaignsCampaignIdSchedulesParams,
    headers: CampaignsModel.DELETECampaignsCampaignIdSchedulesHeaders,
    response: {
      204: CampaignsModel.DELETECampaignsCampaignIdSchedulesResponse204,
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Campaigns API'],
      summary: 'Unschedule a Scheduled Campaign',
      description:
        '**This endpoint allows you to unschedule a campaign that has already been scheduled to be sent.**\n\nA successful unschedule will return a 204.\nIf the specified campaign is in the process of being sent, the only option is to cancel (a different method).',
      operationId: 'DELETE_campaigns-campaign_id-schedules',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/campaigns/:campaign_id/schedules', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.PATCHCampaignsCampaignIdSchedulesParams,
    headers: CampaignsModel.PATCHCampaignsCampaignIdSchedulesHeaders,
    body: CampaignsModel.PATCHCampaignsCampaignIdSchedulesBody,
    response: {
      200: CampaignsModel.PATCHCampaignsCampaignIdSchedulesResponse200,
      400: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Campaigns API'],
      summary: 'Update a Scheduled Campaign',
      description:
        '**This endpoint allows to you change the scheduled time and date for a campaign to be sent.**',
      operationId: 'PATCH_campaigns-campaign_id-schedules',
      security: [{ Authorization: [] }],
    },
  })
  .post('/campaigns/:campaign_id/schedules/now', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.POSTCampaignsCampaignIdSchedulesNowParams,
    headers: CampaignsModel.POSTCampaignsCampaignIdSchedulesNowHeaders,
    response: {
      201: CampaignsModel.POSTCampaignsCampaignIdSchedulesNowResponse201,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Campaigns API'],
      summary: 'Send a Campaign',
      description:
        '**This endpoint allows you to immediately send an existing campaign.**\n\nNormally a POST request would have a body, but since this endpoint is telling us to send a resource that is already created, a request body is not needed.',
      operationId: 'POST_campaigns-campaign_id-schedules-now',
      security: [{ Authorization: [] }],
    },
  })
  .post('/campaigns/:campaign_id/schedules/test', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CampaignsModel.POSTCampaignsCampaignIdSchedulesTestParams,
    headers: CampaignsModel.POSTCampaignsCampaignIdSchedulesTestHeaders,
    body: CampaignsModel.POSTCampaignsCampaignIdSchedulesTestBody,
    response: {
      204: CampaignsModel.POSTCampaignsCampaignIdSchedulesTestResponse204,
      400: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Campaigns API'],
      summary: 'Send a Test Campaign',
      description:
        '**This endpoint allows you to send a test campaign.**\n\nTo send to multiple addresses, use an array for the JSON "to" value ["one@address","two@address"]',
      operationId: 'POST_campaigns-campaign_id-schedules-test',
      security: [{ Authorization: [] }],
    },
  })
