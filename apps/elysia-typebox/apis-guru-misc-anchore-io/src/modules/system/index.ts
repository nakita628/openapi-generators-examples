import { Elysia, t } from 'elysia'
import {
  AnchoreErrorCodeSchema,
  ApiErrorResponseSchema,
  FeedGroupMetadataSchema,
  FeedMetadataSchema,
  FeedSyncResultSchema,
  FeedSyncResultsSchema,
  GateSpecSchema,
  GroupSyncResultSchema,
  ServiceSchema,
  ServiceListSchema,
  StatusResponseSchema,
  SystemStatusResponseSchema,
  TriggerParamSpecSchema,
  TriggerSpecSchema,
} from '../../components/schemas'
import { SystemModel } from './model'

export const system = new Elysia()
  .model({
    AnchoreErrorCode: AnchoreErrorCodeSchema,
    ApiErrorResponse: ApiErrorResponseSchema,
    FeedGroupMetadata: FeedGroupMetadataSchema,
    FeedMetadata: FeedMetadataSchema,
    FeedSyncResult: FeedSyncResultSchema,
    FeedSyncResults: FeedSyncResultsSchema,
    GateSpec: GateSpecSchema,
    GroupSyncResult: GroupSyncResultSchema,
    Service: ServiceSchema,
    ServiceList: ServiceListSchema,
    StatusResponse: StatusResponseSchema,
    SystemStatusResponse: SystemStatusResponseSchema,
    TriggerParamSpec: TriggerParamSpecSchema,
    TriggerSpec: TriggerSpecSchema,
  })
  .get('/system', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemStatusResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['System'],
      summary: 'System status',
      description: 'Get the system status including queue lengths',
      operationId: 'get_service_detail',
    },
  })
  .get('/system/error_codes', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.describe_error_codesResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Describe anchore engine error codes.',
      description: 'Describe anchore engine error codes.',
      operationId: 'describe_error_codes',
    },
  })
  .get('/system/feeds', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.get_system_feedsResponse200, 500: 'ApiErrorResponse' },
    detail: {
      tags: ['System'],
      summary: 'list feeds operations and information',
      description:
        'Return a list of feed and their groups along with update and record count information. This data reflects the state of the policy engine, not the upstream feed service itself.',
      operationId: 'get_system_feeds',
    },
  })
  .post('/system/feeds', ({ query }) => { throw new Error('Not implemented') }, {
    query: SystemModel.post_system_feedsQuery,
    response: { 200: 'FeedSyncResults', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['System'],
      summary: 'trigger feeds operations',
      description:
        'Execute a synchronous feed sync operation. The response will block until complete, then return the result summary.',
      operationId: 'post_system_feeds',
    },
  })
  .put('/system/feeds/:feed', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SystemModel.toggle_feed_enabledParams,
    query: SystemModel.toggle_feed_enabledQuery,
    response: { 200: 'FeedMetadata', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['System'],
      description: 'Disable the feed so that it does not sync on subsequent sync operations',
      operationId: 'toggle_feed_enabled',
    },
  })
  .delete('/system/feeds/:feed', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.delete_feedParams,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['System'],
      description: 'Delete the groups and data for the feed and disable the feed itself',
      operationId: 'delete_feed',
    },
  })
  .put('/system/feeds/:feed/:group', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SystemModel.toggle_group_enabledParams,
    query: SystemModel.toggle_group_enabledQuery,
    response: { 200: SystemModel.toggle_group_enabledResponse200, 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['System'],
      description: 'Disable a specific group within a feed to not sync',
      operationId: 'toggle_group_enabled',
    },
  })
  .delete('/system/feeds/:feed/:group', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.delete_feed_groupParams,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['System'],
      description: 'Delete the group data and disable the group itself',
      operationId: 'delete_feed_group',
    },
  })
  .get('/system/policy_spec', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.describe_policyResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Describe the policy language spec implemented by this service.',
      description: 'Get the policy language spec for this service',
      operationId: 'describe_policy',
    },
  })
  .get('/system/services', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServiceList', 500: 'ApiErrorResponse' },
    detail: { tags: ['System'], summary: 'List system services', operationId: 'list_services' },
  })
  .get('/system/services/:servicename', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.get_services_by_nameParams,
    response: { 200: 'ServiceList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['System'],
      summary: 'Get a service configuration and state',
      operationId: 'get_services_by_name',
    },
  })
  .get('/system/services/:servicename/:hostid', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.get_services_by_name_and_hostParams,
    response: { 200: 'ServiceList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['System'],
      summary: 'Get service config for a specific host',
      operationId: 'get_services_by_name_and_host',
    },
  })
  .delete('/system/services/:servicename/:hostid', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.delete_serviceParams,
    response: { 200: t.Void(), 500: 'ApiErrorResponse' },
    detail: {
      tags: ['System'],
      summary: 'Delete the service config',
      operationId: 'delete_service',
    },
  })
  .post('/system/webhooks/:webhook_type/test', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SystemModel.test_webhookParams,
    query: SystemModel.test_webhookQuery,
    response: { 200: t.Void(), 400: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['System'],
      summary: 'Adds the capabilities to test a webhook delivery for the given notification type',
      description:
        'Loads the Webhook configuration for webhook_type, and sends the notification out as a test',
      operationId: 'test_webhook',
    },
  })
