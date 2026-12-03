import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AgentDeviceIdSchema = type({
  'id?': type('string').describe('Third-party device ID.'),
}).describe('Third-party device ID for one device.')

export type AgentDeviceId = typeof AgentDeviceIdSchema.infer

export const AgentOtherDeviceIdSchema = type({
  'agentId?': type('string').describe('Project ID for your smart home Action.'),
  'deviceId?': type('string').describe('Unique third-party device ID.'),
}).describe('Alternate third-party device ID.')

export type AgentOtherDeviceId = typeof AgentOtherDeviceIdSchema.infer

export const DeviceInfoSchema = type({
  'hwVersion?': type('string').describe('Device hardware version.'),
  'manufacturer?': type('string').describe('Device manufacturer.'),
  'model?': type('string').describe('Device model.'),
  'swVersion?': type('string').describe('Device software version.'),
}).describe('Device information.')

export type DeviceInfo = typeof DeviceInfoSchema.infer

export const DeviceNamesSchema = type({
  'defaultNames?': type('string[]').describe(
    'List of names provided by the manufacturer rather than the user, such as serial numbers, SKUs, etc.',
  ),
  'name?': type('string').describe('Primary name of the device, generally provided by the user.'),
  'nicknames?': type('string[]').describe('Additional names provided by the user for the device.'),
}).describe('Identifiers used to describe the device.')

export type DeviceNames = typeof DeviceNamesSchema.infer

export const DeviceSchema = type({
  'attributes?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('Attributes for the traits supported by the device.'),
  'customData?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'Custom device attributes stored in Home Graph and provided to your smart home Action in each [QUERY](https://developers.home.google.com/cloud-to-cloud/intents/query) and [EXECUTE](https://developers.home.google.com/cloud-to-cloud/intents/execute) intent. Data in this object has a few constraints: No sensitive information, including but not limited to Personally Identifiable Information.',
  ),
  'deviceInfo?': DeviceInfoSchema.describe(
    'Device manufacturer, model, hardware version, and software version.',
  ),
  'id?': type('string').describe('Third-party device ID.'),
  'name?': DeviceNamesSchema.describe('Names given to this device by your smart home Action.'),
  'notificationSupportedByAgent?': type('boolean').describe(
    'Indicates whether your smart home Action will report notifications to Google for this device via ReportStateAndNotification. If your smart home Action enables users to control device notifications, you should update this field and call RequestSyncDevices.',
  ),
  'otherDeviceIds?': type(AgentOtherDeviceIdSchema)
    .array()
    .describe(
      'Alternate IDs associated with this device. This is used to identify cloud synced devices enabled for [local fulfillment](https://developers.home.google.com/local-home/overview).',
    ),
  'roomHint?': type('string').describe(
    'Suggested name for the room where this device is installed. Google attempts to use this value during user setup.',
  ),
  'structureHint?': type('string').describe(
    'Suggested name for the structure where this device is installed. Google attempts to use this value during user setup.',
  ),
  'traits?': type('string[]').describe(
    'Traits supported by the device. See [device traits](https://developers.home.google.com/cloud-to-cloud/traits).',
  ),
  'type?': type('string').describe(
    'Hardware type of the device. See [device types](https://developers.home.google.com/cloud-to-cloud/guides).',
  ),
  'willReportState?': type('boolean').describe(
    'Indicates whether your smart home Action will report state of this device to Google via ReportStateAndNotification.',
  ),
}).describe('Third-party device definition.')

export type Device = typeof DeviceSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const QueryRequestPayloadSchema = type({
  'devices?': type(AgentDeviceIdSchema)
    .array()
    .describe('Third-party device IDs for which to get the device states.'),
}).describe('Payload containing device IDs.')

export type QueryRequestPayload = typeof QueryRequestPayloadSchema.infer

export const QueryRequestInputSchema = type({
  'payload?': QueryRequestPayloadSchema.describe('Payload containing third-party device IDs.'),
}).describe('Device ID inputs to QueryRequest.')

export type QueryRequestInput = typeof QueryRequestInputSchema.infer

export const QueryRequestSchema = type({
  'agentUserId?': type('string').describe('Required. Third-party user ID.'),
  'inputs?': type(QueryRequestInputSchema)
    .array()
    .describe(
      'Required. Inputs containing third-party device IDs for which to get the device states.',
    ),
  'requestId?': type('string').describe('Request ID used for debugging.'),
}).describe('Request type for the [`Query`](#google.home.graph.v1.HomeGraphApiService.Query) call.')

export type QueryRequest = typeof QueryRequestSchema.infer

export const QueryResponsePayloadSchema = type({
  'devices?': type({
    '[string]': type({ '[string]': type('unknown').describe('Properties of the object.') }),
  }).describe('States of the devices. Map of third-party device ID to struct of device states.'),
}).describe('Payload containing device states information.')

export type QueryResponsePayload = typeof QueryResponsePayloadSchema.infer

export const QueryResponseSchema = type({
  'payload?': QueryResponsePayloadSchema.describe(
    'Device states for the devices given in the request.',
  ),
  'requestId?': type('string').describe('Request ID used for debugging. Copied from the request.'),
}).describe(
  'Response type for the [`Query`](#google.home.graph.v1.HomeGraphApiService.Query) call. This should follow the same format as the Google smart home `action.devices.QUERY` [response](https://developers.home.google.com/cloud-to-cloud/intents/query). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "payload": { "devices": { "123": { "on": true, "online": true }, "456": { "on": true, "online": true, "brightness": 80, "color": { "name": "cerulean", "spectrumRGB": 31655 } } } } } ```',
)

export type QueryResponse = typeof QueryResponseSchema.infer

export const ReportStateAndNotificationDeviceSchema = type({
  'notifications?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'Notifications metadata for devices. See the **Device NOTIFICATIONS** section of the individual trait [reference guides](https://developers.home.google.com/cloud-to-cloud/traits).',
  ),
  'states?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'States of devices to update. See the **Device STATES** section of the individual trait [reference guides](https://developers.home.google.com/cloud-to-cloud/traits).',
  ),
}).describe('The states and notifications specific to a device.')

export type ReportStateAndNotificationDevice = typeof ReportStateAndNotificationDeviceSchema.infer

export const StateAndNotificationPayloadSchema = type({
  'devices?': ReportStateAndNotificationDeviceSchema.describe(
    'The devices for updating state and sending notifications.',
  ),
}).describe('Payload containing the state and notification information for devices.')

export type StateAndNotificationPayload = typeof StateAndNotificationPayloadSchema.infer

export const ReportStateAndNotificationRequestSchema = type({
  'agentUserId?': type('string').describe('Required. Third-party user ID.'),
  'eventId?': type('string').describe(
    'Unique identifier per event (for example, a doorbell press).',
  ),
  'followUpToken?': type('string').describe('Deprecated.'),
  'payload?': StateAndNotificationPayloadSchema.describe(
    'Required. State of devices to update and notification metadata for devices.',
  ),
  'requestId?': type('string').describe('Request ID used for debugging.'),
}).describe(
  'Request type for the [`ReportStateAndNotification`](#google.home.graph.v1.HomeGraphApiService.ReportStateAndNotification) call. It may include states, notifications, or both. States and notifications are defined per `device_id` (for example, "123" and "456" in the following example). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "agentUserId": "1234", "payload": { "devices": { "states": { "123": { "on": true }, "456": { "on": true, "brightness": 10 } }, } } } ```',
)

export type ReportStateAndNotificationRequest = typeof ReportStateAndNotificationRequestSchema.infer

export const ReportStateAndNotificationResponseSchema = type({
  'requestId?': type('string').describe(
    'Request ID copied from ReportStateAndNotificationRequest.',
  ),
}).describe(
  'Response type for the [`ReportStateAndNotification`](#google.home.graph.v1.HomeGraphApiService.ReportStateAndNotification) call.',
)

export type ReportStateAndNotificationResponse =
  typeof ReportStateAndNotificationResponseSchema.infer

export const RequestSyncDevicesRequestSchema = type({
  'agentUserId?': type('string').describe('Required. Third-party user ID.'),
  'async?': type('boolean').describe(
    'Optional. If set, the request will be added to a queue and a response will be returned immediately. This enables concurrent requests for the given `agent_user_id`, but the caller will not receive any error responses.',
  ),
}).describe(
  'Request type for the [`RequestSyncDevices`](#google.home.graph.v1.HomeGraphApiService.RequestSyncDevices) call.',
)

export type RequestSyncDevicesRequest = typeof RequestSyncDevicesRequestSchema.infer

export const RequestSyncDevicesResponseSchema = type({}).describe(
  'Response type for the [`RequestSyncDevices`](#google.home.graph.v1.HomeGraphApiService.RequestSyncDevices) call. Intentionally empty upon success. An HTTP response code is returned with more details upon failure.',
)

export type RequestSyncDevicesResponse = typeof RequestSyncDevicesResponseSchema.infer

export const SyncRequestSchema = type({
  'agentUserId?': type('string').describe('Required. Third-party user ID.'),
  'requestId?': type('string').describe('Request ID used for debugging.'),
}).describe('Request type for the [`Sync`](#google.home.graph.v1.HomeGraphApiService.Sync) call.')

export type SyncRequest = typeof SyncRequestSchema.infer

export const SyncResponsePayloadSchema = type({
  'agentUserId?': type('string').describe('Third-party user ID'),
  'devices?': type(DeviceSchema).array().describe('Devices associated with the third-party user.'),
}).describe('Payload containing device information.')

export type SyncResponsePayload = typeof SyncResponsePayloadSchema.infer

export const SyncResponseSchema = type({
  'payload?': SyncResponsePayloadSchema.describe('Devices associated with the third-party user.'),
  'requestId?': type('string').describe('Request ID used for debugging. Copied from the request.'),
}).describe(
  'Response type for the [`Sync`](#google.home.graph.v1.HomeGraphApiService.Sync) call. This should follow the same format as the Google smart home `action.devices.SYNC` [response](https://developers.home.google.com/cloud-to-cloud/intents/sync). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "payload": { "agentUserId": "1836.15267389", "devices": [{ "id": "123", "type": "action.devices.types.OUTLET", "traits": [ "action.devices.traits.OnOff" ], "name": { "defaultNames": ["My Outlet 1234"], "name": "Night light", "nicknames": ["wall plug"] }, "willReportState": false, "deviceInfo": { "manufacturer": "lights-out-inc", "model": "hs1234", "hwVersion": "3.2", "swVersion": "11.4" }, "customData": { "fooValue": 74, "barValue": true, "bazValue": "foo" } }] } } ```',
)

export type SyncResponse = typeof SyncResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/homegraph':
          'Private Service: https://www.googleapis.com/auth/homegraph',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/homegraph':
          'Private Service: https://www.googleapis.com/auth/homegraph',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1DevicesQueryHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': QueryRequestSchema['~standard'] },
  response: { '~standard': QueryResponseSchema['~standard'] },
})

export const postV1DevicesReportStateAndNotificationHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportStateAndNotificationRequestSchema['~standard'] },
  response: { '~standard': ReportStateAndNotificationResponseSchema['~standard'] },
})

export const postV1DevicesRequestSyncHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RequestSyncDevicesRequestSchema['~standard'] },
  response: { '~standard': RequestSyncDevicesResponseSchema['~standard'] },
})

export const postV1DevicesSyncHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SyncRequestSchema['~standard'] },
  response: { '~standard': SyncResponseSchema['~standard'] },
})

export const deleteV1AgentUserIdHandler = defineHandler({
  param: { '~standard': type({ agentUserId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})
