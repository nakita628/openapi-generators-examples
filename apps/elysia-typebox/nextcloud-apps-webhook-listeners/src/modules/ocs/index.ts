import { Elysia } from 'elysia'
import { OCSMetaSchema, WebhookInfoSchema } from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({ OCSMeta: OCSMetaSchema, WebhookInfo: WebhookInfoSchema })
  .get('/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.webhooksIndexQuery,
    headers: OcsModel.webhooksIndexHeaders,
    response: {
      200: OcsModel.webhooksIndexResponse200,
      401: OcsModel.webhooksIndexResponse401,
      403: OcsModel.webhooksIndexResponse403,
    },
    detail: {
      tags: ['webhooks'],
      summary: 'List registered webhooks',
      description: 'This endpoint requires admin access',
      operationId: 'webhooks-index',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.webhooksCreateHeaders,
    body: OcsModel.webhooksCreateBody,
    response: {
      200: OcsModel.webhooksCreateResponse200,
      400: OcsModel.webhooksCreateResponse400,
      401: OcsModel.webhooksCreateResponse401,
      403: OcsModel.webhooksCreateResponse403,
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Register a new webhook',
      description: 'This endpoint requires admin access',
      operationId: 'webhooks-create',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.webhooksShowParams,
    headers: OcsModel.webhooksShowHeaders,
    response: {
      200: OcsModel.webhooksShowResponse200,
      401: OcsModel.webhooksShowResponse401,
      403: OcsModel.webhooksShowResponse403,
      404: OcsModel.webhooksShowResponse404,
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Get details on a registered webhook',
      description: 'This endpoint requires admin access',
      operationId: 'webhooks-show',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.webhooksUpdateParams,
      headers: OcsModel.webhooksUpdateHeaders,
      body: OcsModel.webhooksUpdateBody,
      response: {
        200: OcsModel.webhooksUpdateResponse200,
        400: OcsModel.webhooksUpdateResponse400,
        401: OcsModel.webhooksUpdateResponse401,
        403: OcsModel.webhooksUpdateResponse403,
      },
      detail: {
        tags: ['webhooks'],
        summary: 'Update an existing webhook registration',
        description: 'This endpoint requires admin access',
        operationId: 'webhooks-update',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete('/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.webhooksDestroyParams,
    headers: OcsModel.webhooksDestroyHeaders,
    response: {
      200: OcsModel.webhooksDestroyResponse200,
      400: OcsModel.webhooksDestroyResponse400,
      401: OcsModel.webhooksDestroyResponse401,
      403: OcsModel.webhooksDestroyResponse403,
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Remove an existing webhook registration',
      description: 'This endpoint requires admin access',
      operationId: 'webhooks-destroy',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/byappid/:appid',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.webhooksDeleteByAppIdParams,
      headers: OcsModel.webhooksDeleteByAppIdHeaders,
      response: {
        200: OcsModel.webhooksDeleteByAppIdResponse200,
        400: OcsModel.webhooksDeleteByAppIdResponse400,
        401: OcsModel.webhooksDeleteByAppIdResponse401,
        403: OcsModel.webhooksDeleteByAppIdResponse403,
      },
      detail: {
        tags: ['webhooks'],
        summary: 'Remove all existing webhook registration mapped to an AppAPI app id',
        description: 'This endpoint requires admin access',
        operationId: 'webhooks-delete-by-app-id',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
