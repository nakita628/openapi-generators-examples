import { Elysia, t } from 'elysia'
import {
  AppPortalAccessInSchema,
  AppPortalAccessOutSchema,
  ApplicationInSchema,
  ApplicationOutSchema,
  ApplicationPatchSchema,
  BackgroundTaskStatusSchema,
  BackgroundTaskTypeSchema,
  BulkExpungeContentsInSchema,
  BulkExpungeContentsOutSchema,
  BulkExpungeStatusSchema,
  EmptyResponseSchema,
  EndpointHeadersInSchema,
  EndpointHeadersOutSchema,
  EndpointHeadersPatchInSchema,
  EndpointInSchema,
  EndpointMessageOutSchema,
  EndpointOutSchema,
  EndpointPatchSchema,
  EndpointSecretOutSchema,
  EndpointSecretRotateInSchema,
  EndpointStatsSchema,
  EndpointUpdateSchema,
  EventExampleInSchema,
  EventTypeInSchema,
  EventTypeOutSchema,
  EventTypePatchSchema,
  EventTypeUpdateSchema,
  HTTPValidationErrorSchema,
  HttpErrorOutSchema,
  ListResponseApplicationOutSchema,
  ListResponseEndpointMessageOutSchema,
  ListResponseEndpointOutSchema,
  ListResponseEventTypeOutSchema,
  ListResponseMessageAttemptOutSchema,
  ListResponseMessageEndpointOutSchema,
  ListResponseMessageOutSchema,
  MessageAttemptOutSchema,
  MessageAttemptTriggerTypeSchema,
  MessageEndpointOutSchema,
  MessageInSchema,
  MessageOutSchema,
  MessageStatusSchema,
  MessageStatusTextSchema,
  RecoverInSchema,
  RecoverOutSchema,
  ValidationErrorItemSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AppPortalAccessIn: AppPortalAccessInSchema,
    AppPortalAccessOut: AppPortalAccessOutSchema,
    ApplicationIn: ApplicationInSchema,
    ApplicationOut: ApplicationOutSchema,
    ApplicationPatch: ApplicationPatchSchema,
    BackgroundTaskStatus: BackgroundTaskStatusSchema,
    BackgroundTaskType: BackgroundTaskTypeSchema,
    BulkExpungeContentsIn: BulkExpungeContentsInSchema,
    BulkExpungeContentsOut: BulkExpungeContentsOutSchema,
    BulkExpungeStatus: BulkExpungeStatusSchema,
    EmptyResponse: EmptyResponseSchema,
    EndpointHeadersIn: EndpointHeadersInSchema,
    EndpointHeadersOut: EndpointHeadersOutSchema,
    EndpointHeadersPatchIn: EndpointHeadersPatchInSchema,
    EndpointIn: EndpointInSchema,
    EndpointMessageOut: EndpointMessageOutSchema,
    EndpointOut: EndpointOutSchema,
    EndpointPatch: EndpointPatchSchema,
    EndpointSecretOut: EndpointSecretOutSchema,
    EndpointSecretRotateIn: EndpointSecretRotateInSchema,
    EndpointStats: EndpointStatsSchema,
    EndpointUpdate: EndpointUpdateSchema,
    EventExampleIn: EventExampleInSchema,
    EventTypeIn: EventTypeInSchema,
    EventTypeOut: EventTypeOutSchema,
    EventTypePatch: EventTypePatchSchema,
    EventTypeUpdate: EventTypeUpdateSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    HttpErrorOut: HttpErrorOutSchema,
    ListResponseApplicationOut: ListResponseApplicationOutSchema,
    ListResponseEndpointMessageOut: ListResponseEndpointMessageOutSchema,
    ListResponseEndpointOut: ListResponseEndpointOutSchema,
    ListResponseEventTypeOut: ListResponseEventTypeOutSchema,
    ListResponseMessageAttemptOut: ListResponseMessageAttemptOutSchema,
    ListResponseMessageEndpointOut: ListResponseMessageEndpointOutSchema,
    ListResponseMessageOut: ListResponseMessageOutSchema,
    MessageAttemptOut: MessageAttemptOutSchema,
    MessageAttemptTriggerType: MessageAttemptTriggerTypeSchema,
    MessageEndpointOut: MessageEndpointOutSchema,
    MessageIn: MessageInSchema,
    MessageOut: MessageOutSchema,
    MessageStatus: MessageStatusSchema,
    MessageStatusText: MessageStatusTextSchema,
    RecoverIn: RecoverInSchema,
    RecoverOut: RecoverOutSchema,
    ValidationErrorItem: ValidationErrorItemSchema,
  })
  .get('/api/v1/health/ping', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: [], operationId: 'getApiV1HealthPing' },
  })
  .head('/api/v1/health/ping', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: [], operationId: 'headApiV1HealthPing' },
  })
  .get('/api/v1/health', () => { throw new Error('Not implemented') }, {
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
      tags: ['Health'],
      summary: 'Health',
      description: 'Verify the API server is up and running.',
      operationId: 'v1.health.get',
    },
  })
  .head('/api/v1/health', () => { throw new Error('Not implemented') }, {
    response: {
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Health'],
      summary: 'Health',
      description: 'Verify the API server is up and running.',
      operationId: 'v1.health.get',
    },
  })
  .post('/api/v1/auth/logout', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.logout_api_v1_auth_logout__postHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Logout',
      description: '\nLogout an app token.\n\nTrying to log out other tokens will fail.\n',
      operationId: 'logout_api_v1_auth_logout__post',
    },
  })
  .post('/api/v1/auth/app-portal-access/:app_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1AuthenticationAppPortalAccessParams,
    headers: ApiModel.v1AuthenticationAppPortalAccessHeaders,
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
      summary: 'App Portal Access',
      description:
        'Use this function to get magic links (and authentication codes) for connecting your users to the Consumer Application Portal.',
      operationId: 'v1.authentication.app-portal-access',
    },
  })
  .get('/api/v1/app', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.v1ApplicationListQuery,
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
      operationId: 'v1.application.list',
    },
  })
  .post('/api/v1/app', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.v1ApplicationCreateQuery,
    headers: ApiModel.v1ApplicationCreateHeaders,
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
      operationId: 'v1.application.create',
    },
  })
  .get('/api/v1/app/:app_id', () => { throw new Error('Not implemented') }, {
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
      operationId: 'v1.application.get',
    },
  })
  .put('/api/v1/app/:app_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1ApplicationUpdateParams,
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
      operationId: 'v1.application.update',
    },
  })
  .delete('/api/v1/app/:app_id', () => { throw new Error('Not implemented') }, {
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
      operationId: 'v1.application.delete',
    },
  })
  .patch('/api/v1/app/:app_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationPatch',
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
      summary: 'Patch Application',
      description: 'Partially update an application.',
      operationId: 'patch_application',
    },
  })
  .get('/api/v1/app/:app_id/endpoint', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EndpointListParams,
    query: ApiModel.v1EndpointListQuery,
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
      operationId: 'v1.endpoint.list',
    },
  })
  .post('/api/v1/app/:app_id/endpoint', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EndpointCreateParams,
    headers: ApiModel.v1EndpointCreateHeaders,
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
      operationId: 'v1.endpoint.create',
    },
  })
  .get('/api/v1/app/:app_id/endpoint/:endpoint_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EndpointGetParams,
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
      description: 'Get an endpoint.',
      operationId: 'v1.endpoint.get',
    },
  })
  .put('/api/v1/app/:app_id/endpoint/:endpoint_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EndpointUpdateParams,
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
      operationId: 'v1.endpoint.update',
    },
  })
  .delete('/api/v1/app/:app_id/endpoint/:endpoint_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EndpointDeleteParams,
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
      operationId: 'v1.endpoint.delete',
    },
  })
  .patch('/api/v1/app/:app_id/endpoint/:endpoint_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patch_endpointParams,
    body: 'EndpointPatch',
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
      summary: 'Patch Endpoint',
      description: 'Partially update an endpoint.',
      operationId: 'patch_endpoint',
    },
  })
  .get('/api/v1/app/:app_id/endpoint/:endpoint_id/secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EndpointGetSecretParams,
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
      operationId: 'v1.endpoint.get-secret',
    },
  })
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/rotate',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.v1EndpointRotateSecretParams,
      headers: ApiModel.v1EndpointRotateSecretHeaders,
      body: 'EndpointSecretRotateIn',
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
        summary: 'Rotate Endpoint Secret',
        description:
          "Rotates the endpoint's signing secret.  The previous secret will be valid for the next 24 hours.",
        operationId: 'v1.endpoint.rotate-secret',
      },
    },
  )
  .get('/api/v1/app/:app_id/endpoint/:endpoint_id/stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EndpointGetStatsParams,
    query: ApiModel.v1EndpointGetStatsQuery,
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
      summary: 'Endpoint Stats',
      description: 'Get basic statistics for the endpoint.',
      operationId: 'v1.endpoint.get-stats',
    },
  })
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/send-example',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.v1EndpointSendExampleParams,
      headers: ApiModel.v1EndpointSendExampleHeaders,
      body: 'EventExampleIn',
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
        tags: ['Endpoint'],
        summary: 'Send Event Type Example Message',
        description: 'Send an example message for an event',
        operationId: 'v1.endpoint.send-example',
      },
    },
  )
  .post('/api/v1/app/:app_id/endpoint/:endpoint_id/recover', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EndpointRecoverParams,
    headers: ApiModel.v1EndpointRecoverHeaders,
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
      operationId: 'v1.endpoint.recover',
    },
  })
  .get('/api/v1/app/:app_id/endpoint/:endpoint_id/headers', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EndpointGetHeadersParams,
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
      operationId: 'v1.endpoint.get-headers',
    },
  })
  .put('/api/v1/app/:app_id/endpoint/:endpoint_id/headers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EndpointUpdateHeadersParams,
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
      operationId: 'v1.endpoint.update-headers',
    },
  })
  .patch('/api/v1/app/:app_id/endpoint/:endpoint_id/headers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EndpointPatchHeadersParams,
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
      operationId: 'v1.endpoint.patch-headers',
    },
  })
  .get('/api/v1/event-type', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.v1EventTypeListQuery,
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
      operationId: 'v1.event-type.list',
    },
  })
  .post('/api/v1/event-type', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.v1EventTypeCreateHeaders,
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
      operationId: 'v1.event-type.create',
    },
  })
  .get('/api/v1/event-type/:event_type_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EventTypeGetParams,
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
      operationId: 'v1.event-type.get',
    },
  })
  .put('/api/v1/event-type/:event_type_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EventTypeUpdateParams,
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
      operationId: 'v1.event-type.update',
    },
  })
  .delete('/api/v1/event-type/:event_type_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1EventTypeDeleteParams,
    query: ApiModel.v1EventTypeDeleteQuery,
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
      summary: 'Delete Event Type',
      description:
        'Archive an event type.\n\nEndpoints already configured to filter on an event type will continue to do so after archival.\nHowever, new messages can not be sent with it and endpoints can not filter on it.\nAn event type can be unarchived with the\n[create operation](#operation/create_event_type_api_v1_event_type__post).',
      operationId: 'v1.event-type.delete',
    },
  })
  .patch('/api/v1/event-type/:event_type_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patch_event_typeParams,
    body: 'EventTypePatch',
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
      summary: 'Patch Event Type',
      description: 'Partially update an event type.',
      operationId: 'patch_event_type',
    },
  })
  .get('/api/v1/app/:app_id/msg', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.v1MessageListQuery,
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
      operationId: 'v1.message.list',
    },
  })
  .post('/api/v1/app/:app_id/msg', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1MessageCreateParams,
    query: ApiModel.v1MessageCreateQuery,
    headers: ApiModel.v1MessageCreateHeaders,
    body: 'MessageIn',
    response: {
      202: 'MessageOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message'],
      summary: 'Create Message',
      description:
        "Creates a new message and dispatches it to all of the application's endpoints.\n\nThe `eventId` is an optional custom unique ID. It's verified to be unique only up to a day, after that no verification will be made.\nIf a message with the same `eventId` already exists for any application in your environment, a 409 conflict error will be returned.\n\nThe `eventType` indicates the type and schema of the event. All messages of a certain `eventType` are expected to have the same schema. Endpoints can choose to only listen to specific event types.\nMessages can also have `channels`, which similar to event types let endpoints filter by them. Unlike event types, messages can have multiple channels, and channels don't imply a specific message content or schema.\n\nThe `payload` property is the webhook's body (the actual webhook message). Svix supports payload sizes of up to ~350kb, though it's generally a good idea to keep webhook payloads small, probably no larger than 40kb.",
      operationId: 'v1.message.create',
    },
  })
  .get('/api/v1/app/:app_id/msg/:msg_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1MessageGetParams,
    query: ApiModel.v1MessageGetQuery,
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
      operationId: 'v1.message.get',
    },
  })
  .delete('/api/v1/app/:app_id/msg/:msg_id/content', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1MessageExpungeContentParams,
    response: {
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message'],
      summary: 'Expunge Message Content',
      description:
        "Delete the given message's payload. Useful in cases when a message was accidentally sent with sensitive content.\n\nThe message can't be replayed or resent once its payload has been deleted (or has expired).",
      operationId: 'v1.message.expunge-content',
    },
  })
  .post('/api/v1/app/:app_id/msg/bulk-expunge', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1MessageBulkExpungeContentParams,
    headers: ApiModel.v1MessageBulkExpungeContentHeaders,
    body: 'BulkExpungeContentsIn',
    response: {
      200: 'BulkExpungeContentsOut',
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message'],
      summary: 'Bulk Expunge Message Content',
      description:
        "Delete the payloads from the given messages under the current application\n\nUseful in cases when a message was accidentally sent with sensitive content.\nA message can't be replayed or resent once its payload has been deleted\n(or has expired).",
      operationId: 'v1.message.bulk-expunge-content',
    },
  })
  .get('/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1MessageAttemptGetParams,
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
      summary: 'Get Messageattempt',
      description: '`msg_id`: Use a message id or a message `eventId`',
      operationId: 'v1.message-attempt.get',
    },
  })
  .delete('/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/content', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1MessageAttemptExpungeContentParams,
    response: {
      401: 'HttpErrorOut',
      403: 'HttpErrorOut',
      404: 'HttpErrorOut',
      409: 'HttpErrorOut',
      422: 'HTTPValidationError',
      429: 'HttpErrorOut',
    },
    detail: {
      tags: ['Message Attempt'],
      summary: 'Expunge Attempt Content',
      description:
        "Deletes the given attempt's response body. Useful when an endpoint accidentally returned sensitive content.",
      operationId: 'v1.message-attempt.expunge-content',
    },
  })
  .get('/api/v1/app/:app_id/msg/:msg_id/endpoint', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1MessageAttemptListAttemptedDestinationsParams,
    query: ApiModel.v1MessageAttemptListAttemptedDestinationsQuery,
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
      operationId: 'v1.message-attempt.list-attempted-destinations',
    },
  })
  .post(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/resend',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.v1MessageAttemptResendParams,
      headers: ApiModel.v1MessageAttemptResendHeaders,
      response: {
        202: 'EmptyResponse',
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
        operationId: 'v1.message-attempt.resend',
      },
    },
  )
  .get('/api/v1/app/:app_id/endpoint/:endpoint_id/msg', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1MessageAttemptListAttemptedMessagesParams,
    query: ApiModel.v1MessageAttemptListAttemptedMessagesQuery,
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
      operationId: 'v1.message-attempt.list-attempted-messages',
    },
  })
  .get('/api/v1/app/:app_id/attempt/endpoint/:endpoint_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1MessageAttemptListByEndpointParams,
    query: ApiModel.v1MessageAttemptListByEndpointQuery,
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
      operationId: 'v1.message-attempt.list-by-endpoint',
    },
  })
  .get('/api/v1/app/:app_id/attempt/msg/:msg_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.v1MessageAttemptListByMsgParams,
    query: ApiModel.v1MessageAttemptListByMsgQuery,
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
      operationId: 'v1.message-attempt.list-by-msg',
    },
  })
