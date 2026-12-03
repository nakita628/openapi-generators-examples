import { Elysia } from 'elysia'
import {
  AgentDeviceIdSchema,
  AgentOtherDeviceIdSchema,
  DeviceSchema,
  DeviceInfoSchema,
  DeviceNamesSchema,
  EmptySchema,
  QueryRequestSchema,
  QueryRequestInputSchema,
  QueryRequestPayloadSchema,
  QueryResponseSchema,
  QueryResponsePayloadSchema,
  ReportStateAndNotificationDeviceSchema,
  ReportStateAndNotificationRequestSchema,
  ReportStateAndNotificationResponseSchema,
  RequestSyncDevicesRequestSchema,
  RequestSyncDevicesResponseSchema,
  StateAndNotificationPayloadSchema,
  SyncRequestSchema,
  SyncResponseSchema,
  SyncResponsePayloadSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AgentDeviceId: AgentDeviceIdSchema,
    AgentOtherDeviceId: AgentOtherDeviceIdSchema,
    Device: DeviceSchema,
    DeviceInfo: DeviceInfoSchema,
    DeviceNames: DeviceNamesSchema,
    Empty: EmptySchema,
    QueryRequest: QueryRequestSchema,
    QueryRequestInput: QueryRequestInputSchema,
    QueryRequestPayload: QueryRequestPayloadSchema,
    QueryResponse: QueryResponseSchema,
    QueryResponsePayload: QueryResponsePayloadSchema,
    ReportStateAndNotificationDevice: ReportStateAndNotificationDeviceSchema,
    ReportStateAndNotificationRequest: ReportStateAndNotificationRequestSchema,
    ReportStateAndNotificationResponse: ReportStateAndNotificationResponseSchema,
    RequestSyncDevicesRequest: RequestSyncDevicesRequestSchema,
    RequestSyncDevicesResponse: RequestSyncDevicesResponseSchema,
    StateAndNotificationPayload: StateAndNotificationPayloadSchema,
    SyncRequest: SyncRequestSchema,
    SyncResponse: SyncResponseSchema,
    SyncResponsePayload: SyncResponsePayloadSchema,
  })
  .post('/v1/devices:query', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.homegraphDevicesQueryQuery,
    body: 'QueryRequest',
    response: { 200: 'QueryResponse' },
    detail: {
      tags: ['devices'],
      description:
        "Gets the current states in Home Graph for the given set of the third-party user's devices. The third-party user's identity is passed in via the `agent_user_id` (see QueryRequest). This request must be authorized using service account credentials from your Actions console project.",
      operationId: 'homegraph.devices.query',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/homegraph'],
          Oauth2c: ['https://www.googleapis.com/auth/homegraph'],
        },
      ],
    },
  })
  .post('/v1/devices:reportStateAndNotification', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.homegraphDevicesReportStateAndNotificationQuery,
    body: 'ReportStateAndNotificationRequest',
    response: { 200: 'ReportStateAndNotificationResponse' },
    detail: {
      tags: ['devices'],
      description:
        "Reports device state and optionally sends device notifications. Called by your smart home Action when the state of a third-party device changes or you need to send a notification about the device. See [Implement Report State](https://developers.home.google.com/cloud-to-cloud/integration/report-state) for more information. This method updates the device state according to its declared [traits](https://developers.home.google.com/cloud-to-cloud/primer/device-types-and-traits). Publishing a new state value outside of these traits will result in an `INVALID_ARGUMENT` error response. The third-party user's identity is passed in via the `agent_user_id` (see ReportStateAndNotificationRequest). This request must be authorized using service account credentials from your Actions console project.",
      operationId: 'homegraph.devices.reportStateAndNotification',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/homegraph'],
          Oauth2c: ['https://www.googleapis.com/auth/homegraph'],
        },
      ],
    },
  })
  .post('/v1/devices:requestSync', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.homegraphDevicesRequestSyncQuery,
    body: 'RequestSyncDevicesRequest',
    response: { 200: 'RequestSyncDevicesResponse' },
    detail: {
      tags: ['devices'],
      description:
        "Requests Google to send an `action.devices.SYNC` [intent](https://developers.home.google.com/cloud-to-cloud/intents/sync) to your smart home Action to update device metadata for the given user. The third-party user's identity is passed via the `agent_user_id` (see RequestSyncDevicesRequest). This request must be authorized using service account credentials from your Actions console project.",
      operationId: 'homegraph.devices.requestSync',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/homegraph'],
          Oauth2c: ['https://www.googleapis.com/auth/homegraph'],
        },
      ],
    },
  })
  .post('/v1/devices:sync', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.homegraphDevicesSyncQuery,
    body: 'SyncRequest',
    response: { 200: 'SyncResponse' },
    detail: {
      tags: ['devices'],
      description:
        "Gets all the devices associated with the given third-party user. The third-party user's identity is passed in via the `agent_user_id` (see SyncRequest). This request must be authorized using service account credentials from your Actions console project.",
      operationId: 'homegraph.devices.sync',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/homegraph'],
          Oauth2c: ['https://www.googleapis.com/auth/homegraph'],
        },
      ],
    },
  })
  .delete('/v1/:agentUserId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.homegraphAgentUsersDeleteParams,
    query: V1Model.homegraphAgentUsersDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['agentUsers'],
      description:
        "Unlinks the given third-party user from your smart home Action. All data related to this user will be deleted. For more details on how users link their accounts, see [fulfillment and authentication](https://developers.home.google.com/cloud-to-cloud/primer/fulfillment). The third-party user's identity is passed in via the `agent_user_id` (see DeleteAgentUserRequest). This request must be authorized using service account credentials from your Actions console project.",
      operationId: 'homegraph.agentUsers.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/homegraph'],
          Oauth2c: ['https://www.googleapis.com/auth/homegraph'],
        },
      ],
    },
  })
