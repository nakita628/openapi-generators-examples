import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  WebhookEndpointSchema,
} from '../../components/schemas'
import { WebhookEndpointsModel } from './model'

export const webhookEndpoints = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    WebhookEndpoint: WebhookEndpointSchema,
  })
  .post('/webhook_endpoints/:webhook-endpoint-id/delete', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhookEndpointsModel.delete_a_webhook_endpointParams,
    headers: WebhookEndpointsModel.delete_a_webhook_endpointHeaders,
    response: {
      200: WebhookEndpointsModel.delete_a_webhook_endpointResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['webhook_endpoints'],
      summary: 'Delete a webhook endpoint',
      description:
        'Deletes a webhook endpoint using its unique identifier. Use this API to remove obsolete or inactive webhook endpoints from your Chargebee site. Deleting an endpoint ensures it no longer receives event notifications.\n',
      operationId: 'delete_a_webhook_endpoint',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/webhook_endpoints/:webhook-endpoint-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhookEndpointsModel.retrieve_a_webhook_endpointParams,
    headers: WebhookEndpointsModel.retrieve_a_webhook_endpointHeaders,
    response: {
      200: WebhookEndpointsModel.retrieve_a_webhook_endpointResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['webhook_endpoints'],
      summary: 'Retrieve a webhook endpoint',
      description:
        "Retrieves the details of a specific webhook endpoint using its unique identifier. Use this API to inspect an endpoint's configuration, such as the target URL, subscribed events, and authentication settings.\n",
      operationId: 'retrieve_a_webhook_endpoint',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhook_endpoints/:webhook-endpoint-id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WebhookEndpointsModel.update_a_webhook_endpointParams,
    headers: WebhookEndpointsModel.update_a_webhook_endpointHeaders,
    body: WebhookEndpointsModel.update_a_webhook_endpointBody,
    response: {
      200: WebhookEndpointsModel.update_a_webhook_endpointResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['webhook_endpoints'],
      summary: 'Update webhook endpoint',
      description:
        'Updates the configuration of an existing webhook endpoint using its unique identifier. You can use this API to change properties such as the name, URL, subscribed events, authentication credentials, or API version. This is useful when rotating endpoints, updating destination URLs, or modifying which events your system listens to.\n',
      operationId: 'update_a_webhook_endpoint',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/webhook_endpoints', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WebhookEndpointsModel.list_webhook_endpointsQuery,
    headers: WebhookEndpointsModel.list_webhook_endpointsHeaders,
    response: {
      200: WebhookEndpointsModel.list_webhook_endpointsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['webhook_endpoints'],
      summary: 'List webhook endpoints',
      description:
        "Retrieves all webhook endpoints configured on your Chargebee site. The response includes each endpoint's ID, name, and target URL. Use this API to view, audit, or manage the list of webhook endpoints currently active or configured in your site.\n",
      operationId: 'list_webhook_endpoints',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhook_endpoints', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhookEndpointsModel.create_a_webhook_endpointHeaders,
    body: WebhookEndpointsModel.create_a_webhook_endpointBody,
    response: {
      200: WebhookEndpointsModel.create_a_webhook_endpointResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['webhook_endpoints'],
      summary: 'Create a webhook endpoint',
      description: 'Create a new webhook API endpoint on your Chargebee Site.\n',
      operationId: 'create_a_webhook_endpoint',
      security: [{ BasicAuth: [] }],
    },
  })
