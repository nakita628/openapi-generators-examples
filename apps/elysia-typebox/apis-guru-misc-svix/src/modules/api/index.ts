import { Elysia, t } from 'elysia'
import {
  AppPortalAccessInSchema,
  AppPortalAccessOutSchema,
  ApplicationInSchema,
  ApplicationOutSchema,
  ApplicationTokenExpireInSchema,
  BackgroundTaskOutSchema,
  BackgroundTaskStatusSchema,
  BackgroundTaskTypeSchema,
  DashboardAccessOutSchema,
  EndpointHeadersInSchema,
  EndpointHeadersOutSchema,
  EndpointHeadersPatchInSchema,
  EndpointInSchema,
  EndpointMessageOutSchema,
  EndpointOutSchema,
  EndpointSecretOutSchema,
  EndpointSecretRotateInSchema,
  EndpointStatsSchema,
  EndpointTransformationInSchema,
  EndpointTransformationOutSchema,
  EndpointUpdateSchema,
  EventTypeInSchema,
  EventTypeOutSchema,
  EventTypeUpdateSchema,
  HTTPValidationErrorSchema,
  HttpErrorOutSchema,
  IntegrationInSchema,
  IntegrationKeyOutSchema,
  IntegrationOutSchema,
  IntegrationUpdateSchema,
  ListResponseApplicationOutSchema,
  ListResponseBackgroundTaskOutSchema,
  ListResponseEndpointMessageOutSchema,
  ListResponseEndpointOutSchema,
  ListResponseEventTypeOutSchema,
  ListResponseIntegrationOutSchema,
  ListResponseMessageAttemptEndpointOutSchema,
  ListResponseMessageAttemptOutSchema,
  ListResponseMessageEndpointOutSchema,
  ListResponseMessageOutSchema,
  MessageAttemptEndpointOutSchema,
  MessageAttemptOutSchema,
  MessageAttemptTriggerTypeSchema,
  MessageEndpointOutSchema,
  MessageInSchema,
  MessageOutSchema,
  MessageStatusSchema,
  RecoverInSchema,
  RecoverOutSchema,
  ReplayInSchema,
  ReplayOutSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AppPortalAccessIn: AppPortalAccessInSchema,
    AppPortalAccessOut: AppPortalAccessOutSchema,
    ApplicationIn: ApplicationInSchema,
    ApplicationOut: ApplicationOutSchema,
    ApplicationTokenExpireIn: ApplicationTokenExpireInSchema,
    BackgroundTaskOut: BackgroundTaskOutSchema,
    BackgroundTaskStatus: BackgroundTaskStatusSchema,
    BackgroundTaskType: BackgroundTaskTypeSchema,
    DashboardAccessOut: DashboardAccessOutSchema,
    EndpointHeadersIn: EndpointHeadersInSchema,
    EndpointHeadersOut: EndpointHeadersOutSchema,
    EndpointHeadersPatchIn: EndpointHeadersPatchInSchema,
    EndpointIn: EndpointInSchema,
    EndpointMessageOut: EndpointMessageOutSchema,
    EndpointOut: EndpointOutSchema,
    EndpointSecretOut: EndpointSecretOutSchema,
    EndpointSecretRotateIn: EndpointSecretRotateInSchema,
    EndpointStats: EndpointStatsSchema,
    EndpointTransformationIn: EndpointTransformationInSchema,
    EndpointTransformationOut: EndpointTransformationOutSchema,
    EndpointUpdate: EndpointUpdateSchema,
    EventTypeIn: EventTypeInSchema,
    EventTypeOut: EventTypeOutSchema,
    EventTypeUpdate: EventTypeUpdateSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    HttpErrorOut: HttpErrorOutSchema,
    IntegrationIn: IntegrationInSchema,
    IntegrationKeyOut: IntegrationKeyOutSchema,
    IntegrationOut: IntegrationOutSchema,
    IntegrationUpdate: IntegrationUpdateSchema,
    ListResponseApplicationOut: ListResponseApplicationOutSchema,
    ListResponseBackgroundTaskOut: ListResponseBackgroundTaskOutSchema,
    ListResponseEndpointMessageOut: ListResponseEndpointMessageOutSchema,
    ListResponseEndpointOut: ListResponseEndpointOutSchema,
    ListResponseEventTypeOut: ListResponseEventTypeOutSchema,
    ListResponseIntegrationOut: ListResponseIntegrationOutSchema,
    ListResponseMessageAttemptEndpointOut: ListResponseMessageAttemptEndpointOutSchema,
    ListResponseMessageAttemptOut: ListResponseMessageAttemptOutSchema,
    ListResponseMessageEndpointOut: ListResponseMessageEndpointOutSchema,
    ListResponseMessageOut: ListResponseMessageOutSchema,
    MessageAttemptEndpointOut: MessageAttemptEndpointOutSchema,
    MessageAttemptOut: MessageAttemptOutSchema,
    MessageAttemptTriggerType: MessageAttemptTriggerTypeSchema,
    MessageEndpointOut: MessageEndpointOutSchema,
    MessageIn: MessageInSchema,
    MessageOut: MessageOutSchema,
    MessageStatus: MessageStatusSchema,
    RecoverIn: RecoverInSchema,
    RecoverOut: RecoverOutSchema,
    ReplayIn: ReplayInSchema,
    ReplayOut: ReplayOutSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/api/v1/app', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.list_applications_api_v1_app__getQuery,
    headers: ApiModel.list_applications_api_v1_app__getHeaders,
    response: {
      200: 'ListResponseApplicationOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Application'],
      summary: 'List Applications',
      description: "List of all the organization's applications.",
      operationId: 'list_applications_api_v1_app__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post('/api/v1/app', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.create_application_api_v1_app__postQuery,
    headers: ApiModel.create_application_api_v1_app__postHeaders,
    body: 'ApplicationIn',
    response: {
      200: 'ApplicationOut',
      201: 'ApplicationOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Application'],
      summary: 'Create Application',
      description: 'Create a new application.',
      operationId: 'create_application_api_v1_app__post',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_application_api_v1_app__app_id___getParams,
    headers: ApiModel.get_application_api_v1_app__app_id___getHeaders,
    response: {
      200: 'ApplicationOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Application'],
      summary: 'Get Application',
      description: 'Get an application.',
      operationId: 'get_application_api_v1_app__app_id___get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .put('/api/v1/app/:app_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_application_api_v1_app__app_id___putParams,
    headers: ApiModel.update_application_api_v1_app__app_id___putHeaders,
    body: 'ApplicationIn',
    response: {
      200: 'ApplicationOut',
      201: 'ApplicationOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Application'],
      summary: 'Update Application',
      description: 'Update an application.',
      operationId: 'update_application_api_v1_app__app_id___put',
      security: [{ HTTPBearer: [] }],
    },
  })
  .delete('/api/v1/app/:app_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delete_application_api_v1_app__app_id___deleteParams,
    headers: ApiModel.delete_application_api_v1_app__app_id___deleteHeaders,
    response: {
      204: t.Void(),
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Application'],
      summary: 'Delete Application',
      description: 'Delete an application.',
      operationId: 'delete_application_api_v1_app__app_id___delete',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/attempt/endpoint/:endpoint_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params:
      ApiModel.list_attempts_by_endpoint_api_v1_app__app_id__attempt_endpoint__endpoint_id___getParams,
    query:
      ApiModel.list_attempts_by_endpoint_api_v1_app__app_id__attempt_endpoint__endpoint_id___getQuery,
    headers:
      ApiModel.list_attempts_by_endpoint_api_v1_app__app_id__attempt_endpoint__endpoint_id___getHeaders,
    response: {
      200: 'ListResponseMessageAttemptOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message Attempt'],
      summary: 'List Attempts By Endpoint',
      description: 'List attempts by endpoint id',
      operationId:
        'list_attempts_by_endpoint_api_v1_app__app_id__attempt_endpoint__endpoint_id___get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/attempt/msg/:msg_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.list_attempts_by_msg_api_v1_app__app_id__attempt_msg__msg_id___getParams,
    query: ApiModel.list_attempts_by_msg_api_v1_app__app_id__attempt_msg__msg_id___getQuery,
    headers: ApiModel.list_attempts_by_msg_api_v1_app__app_id__attempt_msg__msg_id___getHeaders,
    response: {
      200: 'ListResponseMessageAttemptOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message Attempt'],
      summary: 'List Attempts By Msg',
      description: 'List attempts by message id',
      operationId: 'list_attempts_by_msg_api_v1_app__app_id__attempt_msg__msg_id___get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/endpoint', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.list_endpoints_api_v1_app__app_id__endpoint__getParams,
    query: ApiModel.list_endpoints_api_v1_app__app_id__endpoint__getQuery,
    headers: ApiModel.list_endpoints_api_v1_app__app_id__endpoint__getHeaders,
    response: {
      200: 'ListResponseEndpointOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Endpoint'],
      summary: 'List Endpoints',
      description: "List the application's endpoints.",
      operationId: 'list_endpoints_api_v1_app__app_id__endpoint__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post('/api/v1/app/:app_id/endpoint', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.create_endpoint_api_v1_app__app_id__endpoint__postParams,
    headers: ApiModel.create_endpoint_api_v1_app__app_id__endpoint__postHeaders,
    body: 'EndpointIn',
    response: {
      201: 'EndpointOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Endpoint'],
      summary: 'Create Endpoint',
      description:
        'Create a new endpoint for the application.\n\nWhen `secret` is `null` the secret is automatically generated (recommended)',
      operationId: 'create_endpoint_api_v1_app__app_id__endpoint__post',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/endpoint/:endpoint_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_endpoint_api_v1_app__app_id__endpoint__endpoint_id___getParams,
    headers: ApiModel.get_endpoint_api_v1_app__app_id__endpoint__endpoint_id___getHeaders,
    response: {
      200: 'EndpointOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Endpoint'],
      summary: 'Get Endpoint',
      description: 'Get an application.',
      operationId: 'get_endpoint_api_v1_app__app_id__endpoint__endpoint_id___get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .put('/api/v1/app/:app_id/endpoint/:endpoint_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_endpoint_api_v1_app__app_id__endpoint__endpoint_id___putParams,
    headers: ApiModel.update_endpoint_api_v1_app__app_id__endpoint__endpoint_id___putHeaders,
    body: 'EndpointUpdate',
    response: {
      200: 'EndpointOut',
      201: 'EndpointOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Endpoint'],
      summary: 'Update Endpoint',
      description: 'Update an endpoint.',
      operationId: 'update_endpoint_api_v1_app__app_id__endpoint__endpoint_id___put',
      security: [{ HTTPBearer: [] }],
    },
  })
  .delete('/api/v1/app/:app_id/endpoint/:endpoint_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delete_endpoint_api_v1_app__app_id__endpoint__endpoint_id___deleteParams,
    headers: ApiModel.delete_endpoint_api_v1_app__app_id__endpoint__endpoint_id___deleteHeaders,
    response: {
      204: t.Void(),
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Endpoint'],
      summary: 'Delete Endpoint',
      description: 'Delete an endpoint.',
      operationId: 'delete_endpoint_api_v1_app__app_id__endpoint__endpoint_id___delete',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/endpoint/:endpoint_id/headers', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params:
      ApiModel.get_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__getParams,
    headers:
      ApiModel.get_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__getHeaders,
    response: {
      200: 'EndpointHeadersOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Endpoint'],
      summary: 'Get Endpoint Headers',
      description: 'Get the additional headers to be sent with the webhook',
      operationId: 'get_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .put('/api/v1/app/:app_id/endpoint/:endpoint_id/headers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params:
      ApiModel.update_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__putParams,
    headers:
      ApiModel.update_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__putHeaders,
    body: 'EndpointHeadersIn',
    response: {
      204: t.Void(),
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Endpoint'],
      summary: 'Update Endpoint Headers',
      description: 'Set the additional headers to be sent with the webhook',
      operationId:
        'update_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__put',
      security: [{ HTTPBearer: [] }],
    },
  })
  .patch('/api/v1/app/:app_id/endpoint/:endpoint_id/headers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params:
      ApiModel.patch_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__patchParams,
    headers:
      ApiModel.patch_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__patchHeaders,
    body: 'EndpointHeadersPatchIn',
    response: {
      204: t.Void(),
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Endpoint'],
      summary: 'Patch Endpoint Headers',
      description: 'Partially set the additional headers to be sent with the webhook',
      operationId:
        'patch_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__patch',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/endpoint/:endpoint_id/msg', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params:
      ApiModel.list_attempted_messages_api_v1_app__app_id__endpoint__endpoint_id__msg__getParams,
    query:
      ApiModel.list_attempted_messages_api_v1_app__app_id__endpoint__endpoint_id__msg__getQuery,
    headers:
      ApiModel.list_attempted_messages_api_v1_app__app_id__endpoint__endpoint_id__msg__getHeaders,
    response: {
      200: 'ListResponseEndpointMessageOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message Attempt'],
      summary: 'List Attempted Messages',
      description:
        'List messages for a particular endpoint. Additionally includes metadata about the latest message attempt.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.',
      operationId: 'list_attempted_messages_api_v1_app__app_id__endpoint__endpoint_id__msg__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post('/api/v1/app/:app_id/endpoint/:endpoint_id/recover', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params:
      ApiModel.recover_failed_webhooks_api_v1_app__app_id__endpoint__endpoint_id__recover__postParams,
    headers:
      ApiModel.recover_failed_webhooks_api_v1_app__app_id__endpoint__endpoint_id__recover__postHeaders,
    body: 'RecoverIn',
    response: {
      202: 'RecoverOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Endpoint'],
      summary: 'Recover Failed Webhooks',
      description: 'Resend all failed messages since a given time.',
      operationId:
        'recover_failed_webhooks_api_v1_app__app_id__endpoint__endpoint_id__recover__post',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/replay-missing',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.replay_missing_webhooks_api_v1_app__app_id__endpoint__endpoint_id__replay_missing__postParams,
      headers:
        ApiModel.replay_missing_webhooks_api_v1_app__app_id__endpoint__endpoint_id__replay_missing__postHeaders,
      body: 'ReplayIn',
      response: {
        202: 'ReplayOut',
        401: 'HttpErrorOut',
        403: 'HttpErrorOut',
        404: 'HttpErrorOut',
        409: 'HttpErrorOut',
        422: 'HTTPValidationError',
        429: 'HttpErrorOut',
      },
      detail: {
        tags: ['Endpoint'],
        summary: 'Replay Missing Webhooks',
        description:
          'Replays messages to the endpoint. Only messages that were created after `since` will be sent. Messages that were previously sent to the endpoint are not resent.',
        operationId:
          'replay_missing_webhooks_api_v1_app__app_id__endpoint__endpoint_id__replay_missing__post',
        security: [{ HTTPBearer: [] }],
      },
    },
  )
  .get('/api/v1/app/:app_id/endpoint/:endpoint_id/secret', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params:
      ApiModel.get_endpoint_secret_api_v1_app__app_id__endpoint__endpoint_id__secret__getParams,
    headers:
      ApiModel.get_endpoint_secret_api_v1_app__app_id__endpoint__endpoint_id__secret__getHeaders,
    response: {
      200: 'EndpointSecretOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Endpoint'],
      summary: 'Get Endpoint Secret',
      description:
        "Get the endpoint's signing secret.\n\nThis is used to verify the authenticity of the webhook.\nFor more information please refer to [the consuming webhooks docs](https://docs.svix.com/consuming-webhooks/).",
      operationId: 'get_endpoint_secret_api_v1_app__app_id__endpoint__endpoint_id__secret__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/rotate',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.rotate_endpoint_secret_api_v1_app__app_id__endpoint__endpoint_id__secret_rotate__postParams,
      headers:
        ApiModel.rotate_endpoint_secret_api_v1_app__app_id__endpoint__endpoint_id__secret_rotate__postHeaders,
      body: 'EndpointSecretRotateIn',
      response: {
        204: t.Void(),
        400: 'HttpErrorOut',
        401: 'HttpErrorOut',
        403: 'HttpErrorOut',
        404: 'HttpErrorOut',
        409: 'HttpErrorOut',
        422: 'HTTPValidationError',
        429: 'HttpErrorOut',
      },
      detail: {
        tags: ['Endpoint'],
        summary: 'Rotate Endpoint Secret',
        description:
          "Rotates the endpoint's signing secret.  The previous secret will be valid for the next 24 hours.",
        operationId:
          'rotate_endpoint_secret_api_v1_app__app_id__endpoint__endpoint_id__secret_rotate__post',
        security: [{ HTTPBearer: [] }],
      },
    },
  )
  .get('/api/v1/app/:app_id/endpoint/:endpoint_id/stats', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_endpoint_stats_api_v1_app__app_id__endpoint__endpoint_id__stats__getParams,
    query: ApiModel.get_endpoint_stats_api_v1_app__app_id__endpoint__endpoint_id__stats__getQuery,
    headers:
      ApiModel.get_endpoint_stats_api_v1_app__app_id__endpoint__endpoint_id__stats__getHeaders,
    response: {
      200: 'EndpointStats',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Endpoint'],
      summary: 'Get Endpoint Stats',
      description: 'Get basic statistics for the endpoint.',
      operationId: 'get_endpoint_stats_api_v1_app__app_id__endpoint__endpoint_id__stats__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/endpoint/:endpoint_id/transformation', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params:
      ApiModel.get_endpoint_transformation_api_v1_app__app_id__endpoint__endpoint_id__transformation__getParams,
    headers:
      ApiModel.get_endpoint_transformation_api_v1_app__app_id__endpoint__endpoint_id__transformation__getHeaders,
    response: {
      200: 'EndpointTransformationOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Endpoint'],
      summary: 'Get Endpoint Transformation',
      description: 'Get the transformation code associated with this endpoint',
      operationId:
        'get_endpoint_transformation_api_v1_app__app_id__endpoint__endpoint_id__transformation__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/transformation',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.set_endpoint_transformation_api_v1_app__app_id__endpoint__endpoint_id__transformation__patchParams,
      headers:
        ApiModel.set_endpoint_transformation_api_v1_app__app_id__endpoint__endpoint_id__transformation__patchHeaders,
      body: 'EndpointTransformationIn',
      response: {
        204: t.Void(),
        401: 'HttpErrorOut',
        403: 'HttpErrorOut',
        404: 'HttpErrorOut',
        409: 'HttpErrorOut',
        422: 'HTTPValidationError',
        429: 'HttpErrorOut',
      },
      detail: {
        tags: ['Endpoint'],
        summary: 'Set Endpoint Transformation',
        description: 'Set or unset the transformation code associated with this endpoint',
        operationId:
          'set_endpoint_transformation_api_v1_app__app_id__endpoint__endpoint_id__transformation__patch',
        security: [{ HTTPBearer: [] }],
      },
    },
  )
  .get('/api/v1/app/:app_id/integration', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.list_integrations_api_v1_app__app_id__integration__getParams,
    query: ApiModel.list_integrations_api_v1_app__app_id__integration__getQuery,
    headers: ApiModel.list_integrations_api_v1_app__app_id__integration__getHeaders,
    response: {
      200: 'ListResponseIntegrationOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Integration'],
      summary: 'List Integrations',
      description: "List the application's integrations.",
      operationId: 'list_integrations_api_v1_app__app_id__integration__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post('/api/v1/app/:app_id/integration', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.create_integration_api_v1_app__app_id__integration__postParams,
    headers: ApiModel.create_integration_api_v1_app__app_id__integration__postHeaders,
    body: 'IntegrationIn',
    response: {
      201: 'IntegrationOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Integration'],
      summary: 'Create Integration',
      description: 'Create an integration.',
      operationId: 'create_integration_api_v1_app__app_id__integration__post',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/integration/:integ_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_integration_api_v1_app__app_id__integration__integ_id___getParams,
    headers: ApiModel.get_integration_api_v1_app__app_id__integration__integ_id___getHeaders,
    response: {
      200: 'IntegrationOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Integration'],
      summary: 'Get Integration',
      description: 'Get an integration.',
      operationId: 'get_integration_api_v1_app__app_id__integration__integ_id___get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .put('/api/v1/app/:app_id/integration/:integ_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_integration_api_v1_app__app_id__integration__integ_id___putParams,
    headers: ApiModel.update_integration_api_v1_app__app_id__integration__integ_id___putHeaders,
    body: 'IntegrationUpdate',
    response: {
      200: 'IntegrationOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Integration'],
      summary: 'Update Integration',
      description: 'Update an integration.',
      operationId: 'update_integration_api_v1_app__app_id__integration__integ_id___put',
      security: [{ HTTPBearer: [] }],
    },
  })
  .delete('/api/v1/app/:app_id/integration/:integ_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delete_integration_api_v1_app__app_id__integration__integ_id___deleteParams,
    headers: ApiModel.delete_integration_api_v1_app__app_id__integration__integ_id___deleteHeaders,
    response: {
      204: t.Void(),
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Integration'],
      summary: 'Delete Integration',
      description: "Delete an integration and revoke it's key.",
      operationId: 'delete_integration_api_v1_app__app_id__integration__integ_id___delete',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/integration/:integ_id/key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_integration_key_api_v1_app__app_id__integration__integ_id__key__getParams,
    headers:
      ApiModel.get_integration_key_api_v1_app__app_id__integration__integ_id__key__getHeaders,
    response: {
      200: 'IntegrationKeyOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Integration'],
      summary: 'Get Integration Key',
      description: "Get an integration's key.",
      operationId: 'get_integration_key_api_v1_app__app_id__integration__integ_id__key__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post('/api/v1/app/:app_id/integration/:integ_id/key/rotate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params:
      ApiModel.rotate_integration_key_api_v1_app__app_id__integration__integ_id__key_rotate__postParams,
    headers:
      ApiModel.rotate_integration_key_api_v1_app__app_id__integration__integ_id__key_rotate__postHeaders,
    response: {
      200: 'IntegrationKeyOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Integration'],
      summary: 'Rotate Integration Key',
      description: "Rotate the integration's key. The previous key will be immediately revoked.",
      operationId:
        'rotate_integration_key_api_v1_app__app_id__integration__integ_id__key_rotate__post',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/msg', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.list_messages_api_v1_app__app_id__msg__getParams,
    query: ApiModel.list_messages_api_v1_app__app_id__msg__getQuery,
    headers: ApiModel.list_messages_api_v1_app__app_id__msg__getHeaders,
    response: {
      200: 'ListResponseMessageOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message'],
      summary: 'List Messages',
      description:
        "List all of the application's messages.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.\nThe `after` parameter lets you filter all items created after a certain date and is ignored if an iterator is passed.\n`before` and `after` cannot be used simultaneously.",
      operationId: 'list_messages_api_v1_app__app_id__msg__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post('/api/v1/app/:app_id/msg', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.create_message_api_v1_app__app_id__msg__postParams,
    query: ApiModel.create_message_api_v1_app__app_id__msg__postQuery,
    headers: ApiModel.create_message_api_v1_app__app_id__msg__postHeaders,
    body: 'MessageIn',
    response: {
      202: 'MessageOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      413: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message'],
      summary: 'Create Message',
      description:
        "Creates a new message and dispatches it to all of the application's endpoints.\n\nThe `eventId` is an optional custom unique ID. It's verified to be unique only up to a day, after that no verification will be made.\nIf a message with the same `eventId` already exists for any application in your environment, a 409 conflict error will be returned.\n\nThe `eventType` indicates the type and schema of the event. All messages of a certain `eventType` are expected to have the same schema. Endpoints can choose to only listen to specific event types.\nMessages can also have `channels`, which similar to event types let endpoints filter by them. Unlike event types, messages can have multiple channels, and channels don't imply a specific message content or schema.\n\nThe `payload` property is the webhook's body (the actual webhook message). Svix supports payload sizes of up to ~350kb, though it's generally a good idea to keep webhook payloads small, probably no larger than 40kb.\n\nThe optional `application` property will be used to create an application if the application referenced in the path does not exist. If it does then this property is ignored.",
      operationId: 'create_message_api_v1_app__app_id__msg__post',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/msg/:msg_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_message_api_v1_app__app_id__msg__msg_id___getParams,
    headers: ApiModel.get_message_api_v1_app__app_id__msg__msg_id___getHeaders,
    response: {
      200: 'MessageOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message'],
      summary: 'Get Message',
      description: 'Get a message by its ID or eventID.',
      operationId: 'get_message_api_v1_app__app_id__msg__msg_id___get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/msg/:msg_id/attempt', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.list_attempts_api_v1_app__app_id__msg__msg_id__attempt__getParams,
    query: ApiModel.list_attempts_api_v1_app__app_id__msg__msg_id__attempt__getQuery,
    headers: ApiModel.list_attempts_api_v1_app__app_id__msg__msg_id__attempt__getHeaders,
    response: {
      200: 'ListResponseMessageAttemptOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message Attempt'],
      summary: 'List Attempts',
      description:
        'Deprecated: Please use "List Attempts by Endpoint" and "List Attempts by Msg" instead.\n\n`msg_id`: Use a message id or a message `eventId`',
      operationId: 'list_attempts_api_v1_app__app_id__msg__msg_id__attempt__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_attempt_api_v1_app__app_id__msg__msg_id__attempt__attempt_id___getParams,
    headers: ApiModel.get_attempt_api_v1_app__app_id__msg__msg_id__attempt__attempt_id___getHeaders,
    response: {
      200: 'MessageAttemptOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message Attempt'],
      summary: 'Get Attempt',
      description: '`msg_id`: Use a message id or a message `eventId`',
      operationId: 'get_attempt_api_v1_app__app_id__msg__msg_id__attempt__attempt_id___get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/content',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.expunge_attempt_content_api_v1_app__app_id__msg__msg_id__attempt__attempt_id__content__deleteParams,
      headers:
        ApiModel.expunge_attempt_content_api_v1_app__app_id__msg__msg_id__attempt__attempt_id__content__deleteHeaders,
      response: {
        204: t.Void(),
        401: 'HttpErrorOut',
        403: 'HttpErrorOut',
        404: 'HttpErrorOut',
        409: 'HttpErrorOut',
        422: 'HTTPValidationError',
        429: 'HttpErrorOut',
      },
      detail: {
        tags: ['Message Attempt'],
        summary: 'Delete attempt response body',
        description:
          "Deletes the given attempt's response body. Useful when an endpoint accidentally returned sensitive content.",
        operationId:
          'expunge_attempt_content_api_v1_app__app_id__msg__msg_id__attempt__attempt_id__content__delete',
        security: [{ HTTPBearer: [] }],
      },
    },
  )
  .delete('/api/v1/app/:app_id/msg/:msg_id/content', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.expunge_message_payload_api_v1_app__app_id__msg__msg_id__content__deleteParams,
    headers:
      ApiModel.expunge_message_payload_api_v1_app__app_id__msg__msg_id__content__deleteHeaders,
    response: {
      204: t.Void(),
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message'],
      summary: 'Delete message payload',
      description:
        "Delete the given message's payload. Useful in cases when a message was accidentally sent with sensitive content.\n\nThe message can't be replayed or resent once its payload has been deleted or expired.",
      operationId: 'expunge_message_payload_api_v1_app__app_id__msg__msg_id__content__delete',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/app/:app_id/msg/:msg_id/endpoint', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params:
      ApiModel.list_attempted_destinations_api_v1_app__app_id__msg__msg_id__endpoint__getParams,
    query: ApiModel.list_attempted_destinations_api_v1_app__app_id__msg__msg_id__endpoint__getQuery,
    headers:
      ApiModel.list_attempted_destinations_api_v1_app__app_id__msg__msg_id__endpoint__getHeaders,
    response: {
      200: 'ListResponseMessageEndpointOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message Attempt'],
      summary: 'List Attempted Destinations',
      description: '`msg_id`: Use a message id or a message `eventId`',
      operationId: 'list_attempted_destinations_api_v1_app__app_id__msg__msg_id__endpoint__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/attempt',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.list_attempts_for_endpoint_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__attempt__getParams,
      query:
        ApiModel.list_attempts_for_endpoint_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__attempt__getQuery,
      headers:
        ApiModel.list_attempts_for_endpoint_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__attempt__getHeaders,
      response: {
        200: 'ListResponseMessageAttemptEndpointOut',
        401: 'HttpErrorOut',
        403: 'HttpErrorOut',
        404: 'HttpErrorOut',
        409: 'HttpErrorOut',
        422: 'HTTPValidationError',
        429: 'HttpErrorOut',
      },
      detail: {
        tags: ['Message Attempt'],
        summary: 'List Attempts For Endpoint',
        description:
          'DEPRECATED: please use list_attempts with endpoint_id as a query parameter instead.\n\nList the message attempts for a particular endpoint.\n\nReturning the endpoint.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.',
        operationId:
          'list_attempts_for_endpoint_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__attempt__get',
        security: [{ HTTPBearer: [] }],
      },
    },
  )
  .post(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/resend',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.resend_webhook_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__resend__postParams,
      headers:
        ApiModel.resend_webhook_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__resend__postHeaders,
      response: {
        202: t.Void(),
        400: 'HttpErrorOut',
        401: 'HttpErrorOut',
        403: 'HttpErrorOut',
        404: 'HttpErrorOut',
        409: 'HttpErrorOut',
        422: 'HTTPValidationError',
        429: 'HttpErrorOut',
      },
      detail: {
        tags: ['Message Attempt'],
        summary: 'Resend Webhook',
        description: 'Resend a message to the specified endpoint.',
        operationId:
          'resend_webhook_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__resend__post',
        security: [{ HTTPBearer: [] }],
      },
    },
  )
  .post('/api/v1/auth/app-portal-access/:app_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_app_portal_access_api_v1_auth_app_portal_access__app_id___postParams,
    headers: ApiModel.get_app_portal_access_api_v1_auth_app_portal_access__app_id___postHeaders,
    body: 'AppPortalAccessIn',
    response: {
      200: 'AppPortalAccessOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Authentication'],
      summary: 'Get Consumer App Portal Access',
      description:
        'Use this function to get magic links (and authentication codes) for connecting your users to the Consumer Application Portal.',
      operationId: 'get_app_portal_access_api_v1_auth_app_portal_access__app_id___post',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post('/api/v1/auth/app/:app_id/expire-all', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.expire_all_api_v1_auth_app__app_id__expire_all__postParams,
    headers: ApiModel.expire_all_api_v1_auth_app__app_id__expire_all__postHeaders,
    body: 'ApplicationTokenExpireIn',
    response: {
      204: t.Void(),
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Authentication'],
      summary: 'Expire All',
      description: 'Expire all of the tokens associated with a specific Application',
      operationId: 'expire_all_api_v1_auth_app__app_id__expire_all__post',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post('/api/v1/auth/dashboard-access/:app_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_dashboard_access_api_v1_auth_dashboard_access__app_id___postParams,
    headers: ApiModel.get_dashboard_access_api_v1_auth_dashboard_access__app_id___postHeaders,
    response: {
      200: 'DashboardAccessOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Authentication'],
      summary: 'Get Dashboard Access',
      description:
        'DEPRECATED: Please use `app-portal-access` instead.\n\nUse this function to get magic links (and authentication codes) for connecting your users to the Consumer Application Portal.',
      operationId: 'get_dashboard_access_api_v1_auth_dashboard_access__app_id___post',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post('/api/v1/auth/logout', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.logout_api_v1_auth_logout__postHeaders,
    response: {
      204: t.Void(),
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Authentication'],
      summary: 'Logout',
      description: 'Logout an app token.\n\nTrying to log out other tokens will fail.',
      operationId: 'logout_api_v1_auth_logout__post',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/background-task', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.list_background_tasks_api_v1_background_task__getQuery,
    headers: ApiModel.list_background_tasks_api_v1_background_task__getHeaders,
    response: {
      200: 'ListResponseBackgroundTaskOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Background Tasks'],
      summary: 'List Background Tasks',
      description: 'List background tasks executed in the past 90 days.',
      operationId: 'list_background_tasks_api_v1_background_task__get',
    },
  })
  .get('/api/v1/background-task/:task_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_background_task_api_v1_background_task__task_id___getParams,
    headers: ApiModel.get_background_task_api_v1_background_task__task_id___getHeaders,
    response: {
      200: 'BackgroundTaskOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Background Tasks'],
      summary: 'Get Background Task',
      description: 'Get a background task by ID.',
      operationId: 'get_background_task_api_v1_background_task__task_id___get',
    },
  })
  .get('/api/v1/event-type', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.list_event_types_api_v1_event_type__getQuery,
    headers: ApiModel.list_event_types_api_v1_event_type__getHeaders,
    response: {
      200: 'ListResponseEventTypeOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Event Type'],
      summary: 'List Event Types',
      description: 'Return the list of event types.',
      operationId: 'list_event_types_api_v1_event_type__get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post('/api/v1/event-type', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.create_event_type_api_v1_event_type__postHeaders,
    body: 'EventTypeIn',
    response: {
      201: 'EventTypeOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Event Type'],
      summary: 'Create Event Type',
      description:
        'Create new or unarchive existing event type.\n\nUnarchiving an event type will allow endpoints to filter on it and messages to be sent with it.\nEndpoints filtering on the event type before archival will continue to filter on it.\nThis operation does not preserve the description and schemas.',
      operationId: 'create_event_type_api_v1_event_type__post',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/event-type/:event_type_name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.get_event_type_api_v1_event_type__event_type_name___getParams,
    headers: ApiModel.get_event_type_api_v1_event_type__event_type_name___getHeaders,
    response: {
      200: 'EventTypeOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Event Type'],
      summary: 'Get Event Type',
      description: 'Get an event type.',
      operationId: 'get_event_type_api_v1_event_type__event_type_name___get',
      security: [{ HTTPBearer: [] }],
    },
  })
  .put('/api/v1/event-type/:event_type_name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.update_event_type_api_v1_event_type__event_type_name___putParams,
    headers: ApiModel.update_event_type_api_v1_event_type__event_type_name___putHeaders,
    body: 'EventTypeUpdate',
    response: {
      200: 'EventTypeOut',
      201: 'EventTypeOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Event Type'],
      summary: 'Update Event Type',
      description: 'Update an event type.',
      operationId: 'update_event_type_api_v1_event_type__event_type_name___put',
      security: [{ HTTPBearer: [] }],
    },
  })
  .delete('/api/v1/event-type/:event_type_name', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delete_event_type_api_v1_event_type__event_type_name___deleteParams,
    query: ApiModel.delete_event_type_api_v1_event_type__event_type_name___deleteQuery,
    headers: ApiModel.delete_event_type_api_v1_event_type__event_type_name___deleteHeaders,
    response: {
      204: t.Void(),
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Event Type'],
      summary: 'Archive Event Type',
      description:
        'Archive an event type.\n\nEndpoints already configured to filter on an event type will continue to do so after archival.\nHowever, new messages can not be sent with it and endpoints can not filter on it.\nAn event type can be unarchived with the\n[create operation](#operation/create_event_type_api_v1_event_type__post).\n\nIf `expunge=true` is set then the event type is deleted instead of archived.\nThis can only be used in development environments.',
      operationId: 'delete_event_type_api_v1_event_type__event_type_name___delete',
      security: [{ HTTPBearer: [] }],
    },
  })
  .get('/api/v1/health', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.health_api_v1_health__getHeaders,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['Health'],
      summary: 'Health',
      description: 'Verify the API server is up and running.',
      operationId: 'health_api_v1_health__get',
    },
  })
