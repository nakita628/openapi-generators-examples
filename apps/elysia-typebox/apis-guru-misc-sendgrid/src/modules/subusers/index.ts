import { Elysia } from 'elysia'
import {
  CategoryStatsSchema,
  GlobalErrorResponseSchemaSchema,
  MonitorSchema,
  SubuserSchema,
  SubuserPostSchema,
  SubuserStatsSchema,
} from '../../components/schemas'
import { SubusersModel } from './model'

export const subusers = new Elysia()
  .model({
    CategoryStats: CategoryStatsSchema,
    GlobalErrorResponseSchema: GlobalErrorResponseSchemaSchema,
    Monitor: MonitorSchema,
    Subuser: SubuserSchema,
    SubuserPost: SubuserPostSchema,
    SubuserStats: SubuserStatsSchema,
  })
  .get('/subusers', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubusersModel.GET_subusersQuery,
    response: { 200: SubusersModel.GET_subusersResponse200, 401: 'GlobalErrorResponseSchema' },
    detail: {
      tags: ['Subusers API'],
      summary: 'List all Subusers',
      description:
        '**This endpoint allows you to retrieve a list of all of your subusers.**\n\nYou can choose to retrieve specific subusers as well as limit the results that come back from the API.',
      operationId: 'GET_subusers',
      security: [{ Authorization: [] }],
    },
  })
  .post('/subusers', ({ body }) => { throw new Error('Not implemented') }, {
    body: SubusersModel.POST_subusersBody,
    response: {
      200: 'SubuserPost',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      500: SubusersModel.POST_subusersResponse500,
    },
    detail: {
      tags: ['Subusers API'],
      summary: 'Create Subuser',
      description: '**This endpoint allows you to create a new subuser.**',
      operationId: 'POST_subusers',
      security: [{ Authorization: [] }],
    },
  })
  .get('/subusers/reputations', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubusersModel.GETSubusersReputationsQuery,
    response: { 200: SubusersModel.GETSubusersReputationsResponse200 },
    detail: {
      tags: ['Subusers API'],
      summary: 'Retrieve Subuser Reputations',
      description:
        '**This endpoint allows you to request the reputations for your subusers.**\n\nSubuser sender reputations give a good idea how well a sender is doing with regards to how recipients and recipient servers react to the mail that is being received. When a bounce, spam report, or other negative action happens on a sent email, it will affect your sender rating.',
      operationId: 'GET_subusers-reputations',
      security: [{ Authorization: [] }],
    },
  })
  .get('/subusers/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubusersModel.GETSubusersStatsQuery,
    response: { 200: 'CategoryStats' },
    detail: {
      tags: ['Subuser Statistics'],
      summary: 'Retrieve email statistics for your subusers.',
      description:
        '**This endpoint allows you to retrieve the email statistics for the given subusers.**\n\nYou may retrieve statistics for up to 10 different subusers by including an additional _subusers_ parameter for each additional subuser.',
      operationId: 'GET_subusers-stats',
      security: [{ Authorization: [] }],
    },
  })
  .get('/subusers/stats/monthly', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubusersModel.GETSubusersStatsMonthlyQuery,
    response: { 200: 'SubuserStats' },
    detail: {
      tags: ['Subuser Statistics'],
      summary: 'Retrieve monthly stats for all subusers',
      description:
        '**This endpoint allows you to retrieve the monthly email statistics for all subusers over the given date range.**\n\nWhen using the `sort_by_metric` to sort your stats by a specific metric, you can not sort by the following metrics:\n`bounce_drops`, `deferred`, `invalid_emails`, `processed`, `spam_report_drops`, `spam_reports`, or `unsubscribe_drops`.',
      operationId: 'GET_subusers-stats-monthly',
      security: [{ Authorization: [] }],
    },
  })
  .get('/subusers/stats/sums', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubusersModel.GETSubusersStatsSumsQuery,
    response: { 200: 'CategoryStats' },
    detail: {
      tags: ['Subuser Statistics'],
      summary: 'Retrieve the totals for each email statistic metric for all subusers.',
      description:
        '**This endpoint allows you to retrieve the total sums of each email statistic metric for all subusers over the given date range.**',
      operationId: 'GET_subusers-stats-sums',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/subusers/:subuser_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubusersModel.DELETESubusersSubuserNameParams,
    response: {
      204: SubusersModel.DELETESubusersSubuserNameResponse204,
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Subusers API'],
      summary: 'Delete a subuser',
      description:
        '**This endpoint allows you to delete a subuser.**\n\nThis is a permanent action. Once deleted, a subuser cannot be retrieved.',
      operationId: 'DELETE_subusers-subuser_name',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/subusers/:subuser_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubusersModel.PATCHSubusersSubuserNameParams,
    body: SubusersModel.PATCHSubusersSubuserNameBody,
    response: {
      204: SubusersModel.PATCHSubusersSubuserNameResponse204,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      500: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Subusers API'],
      summary: 'Enable/disable a subuser',
      description: '**This endpoint allows you to enable or disable a subuser.**',
      operationId: 'PATCH_subusers-subuser_name',
      security: [{ Authorization: [] }],
    },
  })
  .put('/subusers/:subuser_name/ips', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubusersModel.PUTSubusersSubuserNameIpsParams,
    body: SubusersModel.PUTSubusersSubuserNameIpsBody,
    response: {
      200: SubusersModel.PUTSubusersSubuserNameIpsResponse200,
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Subusers API'],
      summary: 'Update IPs assigned to a subuser',
      description:
        "**This endpoint allows you update your subusers' assigned IP.**\n\nEach subuser should be assigned to an IP address from which all of this subuser's mail will be sent. Often, this is the same IP as the parent account, but each subuser can have one or more of their own IP addresses as well. \n\nMore information:\n\n* [How to request more IPs](https://sendgrid.com/docs/ui/account-and-settings/dedicated-ip-addresses/)\n* [Setup Reverse DNS](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-reverse-dns/)",
      operationId: 'PUT_subusers-subuser_name-ips',
      security: [{ Authorization: [] }],
    },
  })
  .get('/subusers/:subuser_name/monitor', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubusersModel.GETSubusersSubuserNameMonitorParams,
    response: {
      200: 'Monitor',
      401: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Subuser Monitor Settings'],
      summary: 'Retrieve monitor settings for a subuser',
      operationId: 'GET_subusers-subuser_name-monitor',
      security: [{ Authorization: [] }],
    },
  })
  .put('/subusers/:subuser_name/monitor', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubusersModel.PUTSubusersSubuserNameMonitorParams,
    body: 'Monitor',
    response: {
      200: 'Monitor',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Subuser Monitor Settings'],
      summary: 'Update Monitor Settings for a subuser',
      operationId: 'PUT_subusers-subuser_name-monitor',
      security: [{ Authorization: [] }],
    },
  })
  .post('/subusers/:subuser_name/monitor', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubusersModel.POSTSubusersSubuserNameMonitorParams,
    body: 'Monitor',
    response: {
      200: 'Monitor',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Subuser Monitor Settings'],
      summary: 'Create monitor settings',
      operationId: 'POST_subusers-subuser_name-monitor',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/subusers/:subuser_name/monitor', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubusersModel.DELETESubusersSubuserNameMonitorParams,
    response: {
      204: SubusersModel.DELETESubusersSubuserNameMonitorResponse204,
      401: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Subuser Monitor Settings'],
      summary: 'Delete monitor settings',
      operationId: 'DELETE_subusers-subuser_name-monitor',
      security: [{ Authorization: [] }],
    },
  })
  .get('/subusers/:subuser_name/stats/monthly', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubusersModel.GETSubusersSubuserNameStatsMonthlyParams,
    query: SubusersModel.GETSubusersSubuserNameStatsMonthlyQuery,
    response: { 200: 'SubuserStats' },
    detail: {
      tags: ['Subuser Statistics'],
      summary: 'Retrieve the monthly email statistics for a single subuser',
      description:
        '**This endpoint allows you to retrive the monthly email statistics for a specific subuser.**\n\nWhen using the `sort_by_metric` to sort your stats by a specific metric, you can not sort by the following metrics:\n`bounce_drops`, `deferred`, `invalid_emails`, `processed`, `spam_report_drops`, `spam_reports`, or `unsubscribe_drops`.',
      operationId: 'GET_subusers-subuser_name-stats-monthly',
      security: [{ Authorization: [] }],
    },
  })
