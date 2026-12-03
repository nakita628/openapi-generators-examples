import { Elysia, t } from 'elysia'
import {
  PaginationSchema,
  StatusPageSchema,
  StatusPageImpactSchema,
  StatusPagePostSchema,
  StatusPagePostPostRequestSchema,
  StatusPagePostPutRequestSchema,
  StatusPagePostUpdateSchema,
  StatusPagePostUpdateRequestSchema,
  StatusPagePostmortemSchema,
  StatusPagePostmortemRequestSchema,
  StatusPageServiceSchema,
  StatusPageSeveritySchema,
  StatusPageStatusSchema,
  StatusPageSubscriptionSchema,
} from '../../components/schemas'
import { StatusPagesModel } from './model'

export const statusPages = new Elysia()
  .model({
    Pagination: PaginationSchema,
    StatusPage: StatusPageSchema,
    StatusPageImpact: StatusPageImpactSchema,
    StatusPagePost: StatusPagePostSchema,
    StatusPagePostPostRequest: StatusPagePostPostRequestSchema,
    StatusPagePostPutRequest: StatusPagePostPutRequestSchema,
    StatusPagePostUpdate: StatusPagePostUpdateSchema,
    StatusPagePostUpdateRequest: StatusPagePostUpdateRequestSchema,
    StatusPagePostmortem: StatusPagePostmortemSchema,
    StatusPagePostmortemRequest: StatusPagePostmortemRequestSchema,
    StatusPageService: StatusPageServiceSchema,
    StatusPageSeverity: StatusPageSeveritySchema,
    StatusPageStatus: StatusPageStatusSchema,
    StatusPageSubscription: StatusPageSubscriptionSchema,
  })
  .get('/status_pages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: StatusPagesModel.listStatusPagesQuery,
    headers: StatusPagesModel.listStatusPagesHeaders,
    response: {
      200: StatusPagesModel.listStatusPagesResponse200,
      400: StatusPagesModel.listStatusPagesResponse400,
      401: StatusPagesModel.listStatusPagesResponse401,
      403: StatusPagesModel.listStatusPagesResponse403,
      404: StatusPagesModel.listStatusPagesResponse404,
      429: StatusPagesModel.listStatusPagesResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'List Status Pages',
      description: 'List Status Pages.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'listStatusPages',
    },
  })
  .get('/status_pages/:id/impacts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.listStatusPageImpactsParams,
    query: StatusPagesModel.listStatusPageImpactsQuery,
    headers: StatusPagesModel.listStatusPageImpactsHeaders,
    response: {
      200: StatusPagesModel.listStatusPageImpactsResponse200,
      400: StatusPagesModel.listStatusPageImpactsResponse400,
      401: StatusPagesModel.listStatusPageImpactsResponse401,
      403: StatusPagesModel.listStatusPageImpactsResponse403,
      404: StatusPagesModel.listStatusPageImpactsResponse404,
      429: StatusPagesModel.listStatusPageImpactsResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'List Status Page Impacts',
      description:
        'List Impacts for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'listStatusPageImpacts',
    },
  })
  .get('/status_pages/:id/impacts/:impact_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.getStatusPageImpactParams,
    headers: StatusPagesModel.getStatusPageImpactHeaders,
    response: {
      200: StatusPagesModel.getStatusPageImpactResponse200,
      401: StatusPagesModel.getStatusPageImpactResponse401,
      403: StatusPagesModel.getStatusPageImpactResponse403,
      404: StatusPagesModel.getStatusPageImpactResponse404,
      429: StatusPagesModel.getStatusPageImpactResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Get a Status Page Impact',
      description:
        'Get an Impact for a Status Page by Status Page ID and Impact ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'getStatusPageImpact',
    },
  })
  .get('/status_pages/:id/services', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.listStatusPageServicesParams,
    query: StatusPagesModel.listStatusPageServicesQuery,
    headers: StatusPagesModel.listStatusPageServicesHeaders,
    response: {
      200: StatusPagesModel.listStatusPageServicesResponse200,
      400: StatusPagesModel.listStatusPageServicesResponse400,
      401: StatusPagesModel.listStatusPageServicesResponse401,
      403: StatusPagesModel.listStatusPageServicesResponse403,
      404: StatusPagesModel.listStatusPageServicesResponse404,
      429: StatusPagesModel.listStatusPageServicesResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'List Status Page Services',
      description:
        'List Services for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'listStatusPageServices',
    },
  })
  .get('/status_pages/:id/services/:service_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.getStatusPageServiceParams,
    headers: StatusPagesModel.getStatusPageServiceHeaders,
    response: {
      200: StatusPagesModel.getStatusPageServiceResponse200,
      401: StatusPagesModel.getStatusPageServiceResponse401,
      403: StatusPagesModel.getStatusPageServiceResponse403,
      404: StatusPagesModel.getStatusPageServiceResponse404,
      429: StatusPagesModel.getStatusPageServiceResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Get a Status Page Service',
      description:
        'Get a Service for a Status Page by Status Page ID and Service ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'getStatusPageService',
    },
  })
  .get('/status_pages/:id/severities', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.listStatusPageSeveritiesParams,
    query: StatusPagesModel.listStatusPageSeveritiesQuery,
    headers: StatusPagesModel.listStatusPageSeveritiesHeaders,
    response: {
      200: StatusPagesModel.listStatusPageSeveritiesResponse200,
      400: StatusPagesModel.listStatusPageSeveritiesResponse400,
      401: StatusPagesModel.listStatusPageSeveritiesResponse401,
      403: StatusPagesModel.listStatusPageSeveritiesResponse403,
      404: StatusPagesModel.listStatusPageSeveritiesResponse404,
      429: StatusPagesModel.listStatusPageSeveritiesResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'List Status Page Severities',
      description:
        'List Severities for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'listStatusPageSeverities',
    },
  })
  .get('/status_pages/:id/severities/:severity_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.getStatusPageSeverityParams,
    headers: StatusPagesModel.getStatusPageSeverityHeaders,
    response: {
      200: StatusPagesModel.getStatusPageSeverityResponse200,
      401: StatusPagesModel.getStatusPageSeverityResponse401,
      403: StatusPagesModel.getStatusPageSeverityResponse403,
      404: StatusPagesModel.getStatusPageSeverityResponse404,
      429: StatusPagesModel.getStatusPageSeverityResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Get a Status Page Severity',
      description:
        'Get a Severity for a Status Page by Status Page ID and Severity ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'getStatusPageSeverity',
    },
  })
  .get('/status_pages/:id/statuses', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.listStatusPageStatusesParams,
    query: StatusPagesModel.listStatusPageStatusesQuery,
    headers: StatusPagesModel.listStatusPageStatusesHeaders,
    response: {
      200: StatusPagesModel.listStatusPageStatusesResponse200,
      400: StatusPagesModel.listStatusPageStatusesResponse400,
      401: StatusPagesModel.listStatusPageStatusesResponse401,
      403: StatusPagesModel.listStatusPageStatusesResponse403,
      404: StatusPagesModel.listStatusPageStatusesResponse404,
      429: StatusPagesModel.listStatusPageStatusesResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'List Status Page Statuses',
      description:
        'List Statuses for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'listStatusPageStatuses',
    },
  })
  .get('/status_pages/:id/statuses/:status_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.getStatusPageStatusParams,
    headers: StatusPagesModel.getStatusPageStatusHeaders,
    response: {
      200: StatusPagesModel.getStatusPageStatusResponse200,
      401: StatusPagesModel.getStatusPageStatusResponse401,
      403: StatusPagesModel.getStatusPageStatusResponse403,
      404: StatusPagesModel.getStatusPageStatusResponse404,
      429: StatusPagesModel.getStatusPageStatusResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Get a Status Page Status',
      description:
        'Get a Status for a Status Page by Status Page ID and Status ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'getStatusPageStatus',
    },
  })
  .get('/status_pages/:id/posts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.listStatusPagePostsParams,
    query: StatusPagesModel.listStatusPagePostsQuery,
    headers: StatusPagesModel.listStatusPagePostsHeaders,
    response: {
      200: StatusPagesModel.listStatusPagePostsResponse200,
      400: StatusPagesModel.listStatusPagePostsResponse400,
      401: StatusPagesModel.listStatusPagePostsResponse401,
      403: StatusPagesModel.listStatusPagePostsResponse403,
      404: StatusPagesModel.listStatusPagePostsResponse404,
      429: StatusPagesModel.listStatusPagePostsResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'List Status Page Posts',
      description:
        'List Posts for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'listStatusPagePosts',
    },
  })
  .post('/status_pages/:id/posts', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.createStatusPagePostParams,
    headers: StatusPagesModel.createStatusPagePostHeaders,
    body: StatusPagesModel.createStatusPagePostBody,
    response: {
      201: StatusPagesModel.createStatusPagePostResponse201,
      400: StatusPagesModel.createStatusPagePostResponse400,
      401: StatusPagesModel.createStatusPagePostResponse401,
      403: StatusPagesModel.createStatusPagePostResponse403,
      404: StatusPagesModel.createStatusPagePostResponse404,
      429: StatusPagesModel.createStatusPagePostResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Create a Status Page Post',
      description:
        'Create a Post for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      operationId: 'createStatusPagePost',
    },
  })
  .get('/status_pages/:id/posts/:post_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.getStatusPagePostParams,
    query: StatusPagesModel.getStatusPagePostQuery,
    headers: StatusPagesModel.getStatusPagePostHeaders,
    response: {
      200: StatusPagesModel.getStatusPagePostResponse200,
      401: StatusPagesModel.getStatusPagePostResponse401,
      403: StatusPagesModel.getStatusPagePostResponse403,
      404: StatusPagesModel.getStatusPagePostResponse404,
      429: StatusPagesModel.getStatusPagePostResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Get a Status Page Post',
      description:
        'Get a Post for a Status Page by Status Page ID and Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'getStatusPagePost',
    },
  })
  .put('/status_pages/:id/posts/:post_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.updateStatusPagePostParams,
    headers: StatusPagesModel.updateStatusPagePostHeaders,
    body: StatusPagesModel.updateStatusPagePostBody,
    response: {
      200: StatusPagesModel.updateStatusPagePostResponse200,
      400: StatusPagesModel.updateStatusPagePostResponse400,
      401: StatusPagesModel.updateStatusPagePostResponse401,
      403: StatusPagesModel.updateStatusPagePostResponse403,
      404: StatusPagesModel.updateStatusPagePostResponse404,
      429: StatusPagesModel.updateStatusPagePostResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Update a Status Page Post',
      description:
        'Update a Post for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      operationId: 'updateStatusPagePost',
    },
  })
  .delete('/status_pages/:id/posts/:post_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.deleteStatusPagePostParams,
    headers: StatusPagesModel.deleteStatusPagePostHeaders,
    response: {
      204: t.Void(),
      401: StatusPagesModel.deleteStatusPagePostResponse401,
      403: StatusPagesModel.deleteStatusPagePostResponse403,
      404: StatusPagesModel.deleteStatusPagePostResponse404,
      429: StatusPagesModel.deleteStatusPagePostResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Delete a Status Page Post',
      description:
        'Delete a Post for a Status Page by Status Page ID and Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      operationId: 'deleteStatusPagePost',
    },
  })
  .get('/status_pages/:id/posts/:post_id/post_updates', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.listStatusPagePostUpdatesParams,
    query: StatusPagesModel.listStatusPagePostUpdatesQuery,
    headers: StatusPagesModel.listStatusPagePostUpdatesHeaders,
    response: {
      200: StatusPagesModel.listStatusPagePostUpdatesResponse200,
      400: StatusPagesModel.listStatusPagePostUpdatesResponse400,
      401: StatusPagesModel.listStatusPagePostUpdatesResponse401,
      403: StatusPagesModel.listStatusPagePostUpdatesResponse403,
      404: StatusPagesModel.listStatusPagePostUpdatesResponse404,
      429: StatusPagesModel.listStatusPagePostUpdatesResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'List Status Page Post Updates',
      description:
        'List Post Updates for a Status Page by Status Page ID and Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'listStatusPagePostUpdates',
    },
  })
  .post('/status_pages/:id/posts/:post_id/post_updates', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.createStatusPagePostUpdateParams,
    headers: StatusPagesModel.createStatusPagePostUpdateHeaders,
    body: StatusPagesModel.createStatusPagePostUpdateBody,
    response: {
      201: StatusPagesModel.createStatusPagePostUpdateResponse201,
      400: StatusPagesModel.createStatusPagePostUpdateResponse400,
      401: StatusPagesModel.createStatusPagePostUpdateResponse401,
      403: StatusPagesModel.createStatusPagePostUpdateResponse403,
      404: StatusPagesModel.createStatusPagePostUpdateResponse404,
      429: StatusPagesModel.createStatusPagePostUpdateResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Create a Status Page Post Update',
      description:
        'Create a Post Update for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      operationId: 'createStatusPagePostUpdate',
    },
  })
  .get(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: StatusPagesModel.getPostUpdateParams,
      headers: StatusPagesModel.getPostUpdateHeaders,
      response: {
        200: StatusPagesModel.getPostUpdateResponse200,
        401: StatusPagesModel.getPostUpdateResponse401,
        403: StatusPagesModel.getPostUpdateResponse403,
        404: StatusPagesModel.getPostUpdateResponse404,
        429: StatusPagesModel.getPostUpdateResponse429,
      },
      detail: {
        tags: ['Status Pages'],
        summary: 'Get a Status Page Post Update',
        description:
          'Get a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.read`\n',
        operationId: 'getPostUpdate',
      },
    },
  )
  .put(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: StatusPagesModel.updateStatusPagePostUpdateParams,
      headers: StatusPagesModel.updateStatusPagePostUpdateHeaders,
      body: StatusPagesModel.updateStatusPagePostUpdateBody,
      response: {
        200: StatusPagesModel.updateStatusPagePostUpdateResponse200,
        400: StatusPagesModel.updateStatusPagePostUpdateResponse400,
        401: StatusPagesModel.updateStatusPagePostUpdateResponse401,
        403: StatusPagesModel.updateStatusPagePostUpdateResponse403,
        404: StatusPagesModel.updateStatusPagePostUpdateResponse404,
        429: StatusPagesModel.updateStatusPagePostUpdateResponse429,
      },
      detail: {
        tags: ['Status Pages'],
        summary: 'Update a Status Page Post Update',
        description:
          'Update a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.write`\n',
        operationId: 'updateStatusPagePostUpdate',
      },
    },
  )
  .delete(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: StatusPagesModel.deleteStatusPagePostUpdateParams,
      headers: StatusPagesModel.deleteStatusPagePostUpdateHeaders,
      response: {
        204: t.Void(),
        401: StatusPagesModel.deleteStatusPagePostUpdateResponse401,
        403: StatusPagesModel.deleteStatusPagePostUpdateResponse403,
        404: StatusPagesModel.deleteStatusPagePostUpdateResponse404,
        429: StatusPagesModel.deleteStatusPagePostUpdateResponse429,
      },
      detail: {
        tags: ['Status Pages'],
        summary: 'Delete a Status Page Post Update',
        description:
          'Delete a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.write`\n',
        operationId: 'deleteStatusPagePostUpdate',
      },
    },
  )
  .get('/status_pages/:id/posts/:post_id/postmortem', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.getPostmortemParams,
    headers: StatusPagesModel.getPostmortemHeaders,
    response: {
      200: StatusPagesModel.getPostmortemResponse200,
      401: StatusPagesModel.getPostmortemResponse401,
      403: StatusPagesModel.getPostmortemResponse403,
      404: StatusPagesModel.getPostmortemResponse404,
      429: StatusPagesModel.getPostmortemResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Get a Post Postmortem',
      description:
        'Get a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'getPostmortem',
    },
  })
  .put('/status_pages/:id/posts/:post_id/postmortem', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.createOrUpdateStatusPagePostmortemParams,
    headers: StatusPagesModel.createOrUpdateStatusPagePostmortemHeaders,
    body: StatusPagesModel.createOrUpdateStatusPagePostmortemBody,
    response: {
      200: StatusPagesModel.createOrUpdateStatusPagePostmortemResponse200,
      201: StatusPagesModel.createOrUpdateStatusPagePostmortemResponse201,
      400: StatusPagesModel.createOrUpdateStatusPagePostmortemResponse400,
      401: StatusPagesModel.createOrUpdateStatusPagePostmortemResponse401,
      403: StatusPagesModel.createOrUpdateStatusPagePostmortemResponse403,
      404: StatusPagesModel.createOrUpdateStatusPagePostmortemResponse404,
      429: StatusPagesModel.createOrUpdateStatusPagePostmortemResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Create or Update a Post Postmortem',
      description:
        'Create or Update a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      operationId: 'createOrUpdateStatusPagePostmortem',
    },
  })
  .delete('/status_pages/:id/posts/:post_id/postmortem', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.deleteStatusPagePostmortemParams,
    headers: StatusPagesModel.deleteStatusPagePostmortemHeaders,
    response: {
      204: t.Void(),
      401: StatusPagesModel.deleteStatusPagePostmortemResponse401,
      403: StatusPagesModel.deleteStatusPagePostmortemResponse403,
      404: StatusPagesModel.deleteStatusPagePostmortemResponse404,
      429: StatusPagesModel.deleteStatusPagePostmortemResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Delete a Post Postmortem',
      description:
        'Delete a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      operationId: 'deleteStatusPagePostmortem',
    },
  })
  .get('/status_pages/:id/subscriptions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.listStatusPageSubscriptionsParams,
    query: StatusPagesModel.listStatusPageSubscriptionsQuery,
    headers: StatusPagesModel.listStatusPageSubscriptionsHeaders,
    response: {
      200: StatusPagesModel.listStatusPageSubscriptionsResponse200,
      400: StatusPagesModel.listStatusPageSubscriptionsResponse400,
      401: StatusPagesModel.listStatusPageSubscriptionsResponse401,
      403: StatusPagesModel.listStatusPageSubscriptionsResponse403,
      404: StatusPagesModel.listStatusPageSubscriptionsResponse404,
      429: StatusPagesModel.listStatusPageSubscriptionsResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'List Status Page Subscriptions',
      description:
        'List Subscriptions for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'listStatusPageSubscriptions',
    },
  })
  .post('/status_pages/:id/subscriptions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.createStatusPageSubscriptionParams,
    headers: StatusPagesModel.createStatusPageSubscriptionHeaders,
    body: StatusPagesModel.createStatusPageSubscriptionBody,
    response: {
      201: StatusPagesModel.createStatusPageSubscriptionResponse201,
      400: StatusPagesModel.createStatusPageSubscriptionResponse400,
      401: StatusPagesModel.createStatusPageSubscriptionResponse401,
      403: StatusPagesModel.createStatusPageSubscriptionResponse403,
      404: StatusPagesModel.createStatusPageSubscriptionResponse404,
      429: StatusPagesModel.createStatusPageSubscriptionResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Create a Status Page Subscription',
      description:
        'Create a Subscription for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      operationId: 'createStatusPageSubscription',
    },
  })
  .get('/status_pages/:id/subscriptions/:subscription_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.getStatusPageSubscriptionParams,
    headers: StatusPagesModel.getStatusPageSubscriptionHeaders,
    response: {
      200: StatusPagesModel.getStatusPageSubscriptionResponse200,
      401: StatusPagesModel.getStatusPageSubscriptionResponse401,
      403: StatusPagesModel.getStatusPageSubscriptionResponse403,
      404: StatusPagesModel.getStatusPageSubscriptionResponse404,
      429: StatusPagesModel.getStatusPageSubscriptionResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Get a Status Page Subscription',
      description:
        'Get a Subscription for a Status Page by Status Page ID and Subscription ID.\n\nScoped OAuth requires: `status_pages.read`\n',
      operationId: 'getStatusPageSubscription',
    },
  })
  .delete('/status_pages/:id/subscriptions/:subscription_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatusPagesModel.deleteStatusPageSubscriptionParams,
    headers: StatusPagesModel.deleteStatusPageSubscriptionHeaders,
    response: {
      204: t.Void(),
      401: StatusPagesModel.deleteStatusPageSubscriptionResponse401,
      403: StatusPagesModel.deleteStatusPageSubscriptionResponse403,
      404: StatusPagesModel.deleteStatusPageSubscriptionResponse404,
      429: StatusPagesModel.deleteStatusPageSubscriptionResponse429,
    },
    detail: {
      tags: ['Status Pages'],
      summary: 'Delete a Status Page Subscription',
      description:
        'Delete a Subscription for a Status Page by Status Page ID and Subscription ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      operationId: 'deleteStatusPageSubscription',
    },
  })
