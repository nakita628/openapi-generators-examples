import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AgentDeviceIdSchema = v.pipe(
  v.partial(v.object({ id: v.pipe(v.string(), v.description('Third-party device ID.')) })),
  v.description('Third-party device ID for one device.'),
)

export type AgentDeviceId = v.InferOutput<typeof AgentDeviceIdSchema>

export const AgentOtherDeviceIdSchema = v.pipe(
  v.partial(
    v.object({
      agentId: v.pipe(v.string(), v.description('Project ID for your smart home Action.')),
      deviceId: v.pipe(v.string(), v.description('Unique third-party device ID.')),
    }),
  ),
  v.description('Alternate third-party device ID.'),
)

export type AgentOtherDeviceId = v.InferOutput<typeof AgentOtherDeviceIdSchema>

export const DeviceInfoSchema = v.pipe(
  v.partial(
    v.object({
      hwVersion: v.pipe(v.string(), v.description('Device hardware version.')),
      manufacturer: v.pipe(v.string(), v.description('Device manufacturer.')),
      model: v.pipe(v.string(), v.description('Device model.')),
      swVersion: v.pipe(v.string(), v.description('Device software version.')),
    }),
  ),
  v.description('Device information.'),
)

export type DeviceInfo = v.InferOutput<typeof DeviceInfoSchema>

export const DeviceNamesSchema = v.pipe(
  v.partial(
    v.object({
      defaultNames: v.pipe(
        v.array(v.string()),
        v.description(
          'List of names provided by the manufacturer rather than the user, such as serial numbers, SKUs, etc.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Primary name of the device, generally provided by the user.'),
      ),
      nicknames: v.pipe(
        v.array(v.string()),
        v.description('Additional names provided by the user for the device.'),
      ),
    }),
  ),
  v.description('Identifiers used to describe the device.'),
)

export type DeviceNames = v.InferOutput<typeof DeviceNamesSchema>

export const DeviceSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Attributes for the traits supported by the device.'),
      ),
      customData: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Custom device attributes stored in Home Graph and provided to your smart home Action in each [QUERY](https://developers.home.google.com/cloud-to-cloud/intents/query) and [EXECUTE](https://developers.home.google.com/cloud-to-cloud/intents/execute) intent. Data in this object has a few constraints: No sensitive information, including but not limited to Personally Identifiable Information.',
        ),
      ),
      deviceInfo: v.pipe(
        DeviceInfoSchema,
        v.description('Device manufacturer, model, hardware version, and software version.'),
      ),
      id: v.pipe(v.string(), v.description('Third-party device ID.')),
      name: v.pipe(
        DeviceNamesSchema,
        v.description('Names given to this device by your smart home Action.'),
      ),
      notificationSupportedByAgent: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether your smart home Action will report notifications to Google for this device via ReportStateAndNotification. If your smart home Action enables users to control device notifications, you should update this field and call RequestSyncDevices.',
        ),
      ),
      otherDeviceIds: v.pipe(
        v.array(AgentOtherDeviceIdSchema),
        v.description(
          'Alternate IDs associated with this device. This is used to identify cloud synced devices enabled for [local fulfillment](https://developers.home.google.com/local-home/overview).',
        ),
      ),
      roomHint: v.pipe(
        v.string(),
        v.description(
          'Suggested name for the room where this device is installed. Google attempts to use this value during user setup.',
        ),
      ),
      structureHint: v.pipe(
        v.string(),
        v.description(
          'Suggested name for the structure where this device is installed. Google attempts to use this value during user setup.',
        ),
      ),
      traits: v.pipe(
        v.array(v.string()),
        v.description(
          'Traits supported by the device. See [device traits](https://developers.home.google.com/cloud-to-cloud/traits).',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Hardware type of the device. See [device types](https://developers.home.google.com/cloud-to-cloud/guides).',
        ),
      ),
      willReportState: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether your smart home Action will report state of this device to Google via ReportStateAndNotification.',
        ),
      ),
    }),
  ),
  v.description('Third-party device definition.'),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const QueryRequestPayloadSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(
        v.array(AgentDeviceIdSchema),
        v.description('Third-party device IDs for which to get the device states.'),
      ),
    }),
  ),
  v.description('Payload containing device IDs.'),
)

export type QueryRequestPayload = v.InferOutput<typeof QueryRequestPayloadSchema>

export const QueryRequestInputSchema = v.pipe(
  v.partial(
    v.object({
      payload: v.pipe(
        QueryRequestPayloadSchema,
        v.description('Payload containing third-party device IDs.'),
      ),
    }),
  ),
  v.description('Device ID inputs to QueryRequest.'),
)

export type QueryRequestInput = v.InferOutput<typeof QueryRequestInputSchema>

export const QueryRequestSchema = v.pipe(
  v.partial(
    v.object({
      agentUserId: v.pipe(v.string(), v.description('Required. Third-party user ID.')),
      inputs: v.pipe(
        v.array(QueryRequestInputSchema),
        v.description(
          'Required. Inputs containing third-party device IDs for which to get the device states.',
        ),
      ),
      requestId: v.pipe(v.string(), v.description('Request ID used for debugging.')),
    }),
  ),
  v.description(
    'Request type for the [`Query`](#google.home.graph.v1.HomeGraphApiService.Query) call.',
  ),
)

export type QueryRequest = v.InferOutput<typeof QueryRequestSchema>

export const QueryResponsePayloadSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(
        v.record(
          v.string(),
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        ),
        v.description(
          'States of the devices. Map of third-party device ID to struct of device states.',
        ),
      ),
    }),
  ),
  v.description('Payload containing device states information.'),
)

export type QueryResponsePayload = v.InferOutput<typeof QueryResponsePayloadSchema>

export const QueryResponseSchema = v.pipe(
  v.partial(
    v.object({
      payload: v.pipe(
        QueryResponsePayloadSchema,
        v.description('Device states for the devices given in the request.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description('Request ID used for debugging. Copied from the request.'),
      ),
    }),
  ),
  v.description(
    'Response type for the [`Query`](#google.home.graph.v1.HomeGraphApiService.Query) call. This should follow the same format as the Google smart home `action.devices.QUERY` [response](https://developers.home.google.com/cloud-to-cloud/intents/query). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "payload": { "devices": { "123": { "on": true, "online": true }, "456": { "on": true, "online": true, "brightness": 80, "color": { "name": "cerulean", "spectrumRGB": 31655 } } } } } ```',
  ),
)

export type QueryResponse = v.InferOutput<typeof QueryResponseSchema>

export const ReportStateAndNotificationDeviceSchema = v.pipe(
  v.partial(
    v.object({
      notifications: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Notifications metadata for devices. See the **Device NOTIFICATIONS** section of the individual trait [reference guides](https://developers.home.google.com/cloud-to-cloud/traits).',
        ),
      ),
      states: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'States of devices to update. See the **Device STATES** section of the individual trait [reference guides](https://developers.home.google.com/cloud-to-cloud/traits).',
        ),
      ),
    }),
  ),
  v.description('The states and notifications specific to a device.'),
)

export type ReportStateAndNotificationDevice = v.InferOutput<
  typeof ReportStateAndNotificationDeviceSchema
>

export const StateAndNotificationPayloadSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(
        ReportStateAndNotificationDeviceSchema,
        v.description('The devices for updating state and sending notifications.'),
      ),
    }),
  ),
  v.description('Payload containing the state and notification information for devices.'),
)

export type StateAndNotificationPayload = v.InferOutput<typeof StateAndNotificationPayloadSchema>

export const ReportStateAndNotificationRequestSchema = v.pipe(
  v.partial(
    v.object({
      agentUserId: v.pipe(v.string(), v.description('Required. Third-party user ID.')),
      eventId: v.pipe(
        v.string(),
        v.description('Unique identifier per event (for example, a doorbell press).'),
      ),
      followUpToken: v.pipe(v.string(), v.description('Deprecated.')),
      payload: v.pipe(
        StateAndNotificationPayloadSchema,
        v.description(
          'Required. State of devices to update and notification metadata for devices.',
        ),
      ),
      requestId: v.pipe(v.string(), v.description('Request ID used for debugging.')),
    }),
  ),
  v.description(
    'Request type for the [`ReportStateAndNotification`](#google.home.graph.v1.HomeGraphApiService.ReportStateAndNotification) call. It may include states, notifications, or both. States and notifications are defined per `device_id` (for example, "123" and "456" in the following example). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "agentUserId": "1234", "payload": { "devices": { "states": { "123": { "on": true }, "456": { "on": true, "brightness": 10 } }, } } } ```',
  ),
)

export type ReportStateAndNotificationRequest = v.InferOutput<
  typeof ReportStateAndNotificationRequestSchema
>

export const ReportStateAndNotificationResponseSchema = v.pipe(
  v.partial(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.description('Request ID copied from ReportStateAndNotificationRequest.'),
      ),
    }),
  ),
  v.description(
    'Response type for the [`ReportStateAndNotification`](#google.home.graph.v1.HomeGraphApiService.ReportStateAndNotification) call.',
  ),
)

export type ReportStateAndNotificationResponse = v.InferOutput<
  typeof ReportStateAndNotificationResponseSchema
>

export const RequestSyncDevicesRequestSchema = v.pipe(
  v.partial(
    v.object({
      agentUserId: v.pipe(v.string(), v.description('Required. Third-party user ID.')),
      async: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If set, the request will be added to a queue and a response will be returned immediately. This enables concurrent requests for the given `agent_user_id`, but the caller will not receive any error responses.',
        ),
      ),
    }),
  ),
  v.description(
    'Request type for the [`RequestSyncDevices`](#google.home.graph.v1.HomeGraphApiService.RequestSyncDevices) call.',
  ),
)

export type RequestSyncDevicesRequest = v.InferOutput<typeof RequestSyncDevicesRequestSchema>

export const RequestSyncDevicesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response type for the [`RequestSyncDevices`](#google.home.graph.v1.HomeGraphApiService.RequestSyncDevices) call. Intentionally empty upon success. An HTTP response code is returned with more details upon failure.',
  ),
)

export type RequestSyncDevicesResponse = v.InferOutput<typeof RequestSyncDevicesResponseSchema>

export const SyncRequestSchema = v.pipe(
  v.partial(
    v.object({
      agentUserId: v.pipe(v.string(), v.description('Required. Third-party user ID.')),
      requestId: v.pipe(v.string(), v.description('Request ID used for debugging.')),
    }),
  ),
  v.description(
    'Request type for the [`Sync`](#google.home.graph.v1.HomeGraphApiService.Sync) call.',
  ),
)

export type SyncRequest = v.InferOutput<typeof SyncRequestSchema>

export const SyncResponsePayloadSchema = v.pipe(
  v.partial(
    v.object({
      agentUserId: v.pipe(v.string(), v.description('Third-party user ID')),
      devices: v.pipe(
        v.array(DeviceSchema),
        v.description('Devices associated with the third-party user.'),
      ),
    }),
  ),
  v.description('Payload containing device information.'),
)

export type SyncResponsePayload = v.InferOutput<typeof SyncResponsePayloadSchema>

export const SyncResponseSchema = v.pipe(
  v.partial(
    v.object({
      payload: v.pipe(
        SyncResponsePayloadSchema,
        v.description('Devices associated with the third-party user.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description('Request ID used for debugging. Copied from the request.'),
      ),
    }),
  ),
  v.description(
    'Response type for the [`Sync`](#google.home.graph.v1.HomeGraphApiService.Sync) call. This should follow the same format as the Google smart home `action.devices.SYNC` [response](https://developers.home.google.com/cloud-to-cloud/intents/sync). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "payload": { "agentUserId": "1836.15267389", "devices": [{ "id": "123", "type": "action.devices.types.OUTLET", "traits": [ "action.devices.traits.OnOff" ], "name": { "defaultNames": ["My Outlet 1234"], "name": "Night light", "nicknames": ["wall plug"] }, "willReportState": false, "deviceInfo": { "manufacturer": "lights-out-inc", "model": "hs1234", "hwVersion": "3.2", "swVersion": "11.4" }, "customData": { "fooValue": 74, "barValue": true, "bazValue": "foo" } }] } } ```',
  ),
)

export type SyncResponse = v.InferOutput<typeof SyncResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: QueryRequestSchema,
  response: QueryResponseSchema,
})

export const postV1DevicesReportStateAndNotificationHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReportStateAndNotificationRequestSchema,
  response: ReportStateAndNotificationResponseSchema,
})

export const postV1DevicesRequestSyncHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RequestSyncDevicesRequestSchema,
  response: RequestSyncDevicesResponseSchema,
})

export const postV1DevicesSyncHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SyncRequestSchema,
  response: SyncResponseSchema,
})

export const deleteV1AgentUserIdHandler = defineHandler({
  param: v.object({ agentUserId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
    }),
  ),
  response: EmptySchema,
})
