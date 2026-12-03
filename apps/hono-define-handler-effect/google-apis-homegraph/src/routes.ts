import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AgentDeviceIdSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Third-party device ID.' })),
}).annotate({ description: 'Third-party device ID for one device.' })

export type AgentDeviceId = Schema.Schema.Type<typeof AgentDeviceIdSchema>

export const AgentOtherDeviceIdSchema = Schema.Struct({
  agentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Project ID for your smart home Action.' }),
  ),
  deviceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique third-party device ID.' }),
  ),
}).annotate({ description: 'Alternate third-party device ID.' })

export type AgentOtherDeviceId = Schema.Schema.Type<typeof AgentOtherDeviceIdSchema>

export const DeviceInfoSchema = Schema.Struct({
  hwVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device hardware version.' }),
  ),
  manufacturer: Schema.optionalKey(Schema.String.annotate({ description: 'Device manufacturer.' })),
  model: Schema.optionalKey(Schema.String.annotate({ description: 'Device model.' })),
  swVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device software version.' }),
  ),
}).annotate({ description: 'Device information.' })

export type DeviceInfo = Schema.Schema.Type<typeof DeviceInfoSchema>

export const DeviceNamesSchema = Schema.Struct({
  defaultNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of names provided by the manufacturer rather than the user, such as serial numbers, SKUs, etc.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary name of the device, generally provided by the user.',
    }),
  ),
  nicknames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Additional names provided by the user for the device.',
    }),
  ),
}).annotate({ description: 'Identifiers used to describe the device.' })

export type DeviceNames = Schema.Schema.Type<typeof DeviceNamesSchema>

export const DeviceSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Attributes for the traits supported by the device.' }),
  ),
  customData: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Custom device attributes stored in Home Graph and provided to your smart home Action in each [QUERY](https://developers.home.google.com/cloud-to-cloud/intents/query) and [EXECUTE](https://developers.home.google.com/cloud-to-cloud/intents/execute) intent. Data in this object has a few constraints: No sensitive information, including but not limited to Personally Identifiable Information.',
    }),
  ),
  deviceInfo: Schema.optionalKey(
    DeviceInfoSchema.annotate({
      description: 'Device manufacturer, model, hardware version, and software version.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Third-party device ID.' })),
  name: Schema.optionalKey(
    DeviceNamesSchema.annotate({
      description: 'Names given to this device by your smart home Action.',
    }),
  ),
  notificationSupportedByAgent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether your smart home Action will report notifications to Google for this device via ReportStateAndNotification. If your smart home Action enables users to control device notifications, you should update this field and call RequestSyncDevices.',
    }),
  ),
  otherDeviceIds: Schema.optionalKey(
    Schema.Array(AgentOtherDeviceIdSchema).annotate({
      description:
        'Alternate IDs associated with this device. This is used to identify cloud synced devices enabled for [local fulfillment](https://developers.home.google.com/local-home/overview).',
    }),
  ),
  roomHint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Suggested name for the room where this device is installed. Google attempts to use this value during user setup.',
    }),
  ),
  structureHint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Suggested name for the structure where this device is installed. Google attempts to use this value during user setup.',
    }),
  ),
  traits: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Traits supported by the device. See [device traits](https://developers.home.google.com/cloud-to-cloud/traits).',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Hardware type of the device. See [device types](https://developers.home.google.com/cloud-to-cloud/guides).',
    }),
  ),
  willReportState: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether your smart home Action will report state of this device to Google via ReportStateAndNotification.',
    }),
  ),
}).annotate({ description: 'Third-party device definition.' })

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const QueryRequestPayloadSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(AgentDeviceIdSchema).annotate({
      description: 'Third-party device IDs for which to get the device states.',
    }),
  ),
}).annotate({ description: 'Payload containing device IDs.' })

export type QueryRequestPayload = Schema.Schema.Type<typeof QueryRequestPayloadSchema>

export const QueryRequestInputSchema = Schema.Struct({
  payload: Schema.optionalKey(
    QueryRequestPayloadSchema.annotate({
      description: 'Payload containing third-party device IDs.',
    }),
  ),
}).annotate({ description: 'Device ID inputs to QueryRequest.' })

export type QueryRequestInput = Schema.Schema.Type<typeof QueryRequestInputSchema>

export const QueryRequestSchema = Schema.Struct({
  agentUserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Third-party user ID.' }),
  ),
  inputs: Schema.optionalKey(
    Schema.Array(QueryRequestInputSchema).annotate({
      description:
        'Required. Inputs containing third-party device IDs for which to get the device states.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Request ID used for debugging.' }),
  ),
}).annotate({
  description:
    'Request type for the [`Query`](#google.home.graph.v1.HomeGraphApiService.Query) call.',
})

export type QueryRequest = Schema.Schema.Type<typeof QueryRequestSchema>

export const QueryResponsePayloadSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({ description: 'Properties of the object.' }),
      ),
    ).annotate({
      description:
        'States of the devices. Map of third-party device ID to struct of device states.',
    }),
  ),
}).annotate({ description: 'Payload containing device states information.' })

export type QueryResponsePayload = Schema.Schema.Type<typeof QueryResponsePayloadSchema>

export const QueryResponseSchema = Schema.Struct({
  payload: Schema.optionalKey(
    QueryResponsePayloadSchema.annotate({
      description: 'Device states for the devices given in the request.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Request ID used for debugging. Copied from the request.',
    }),
  ),
}).annotate({
  description:
    'Response type for the [`Query`](#google.home.graph.v1.HomeGraphApiService.Query) call. This should follow the same format as the Google smart home `action.devices.QUERY` [response](https://developers.home.google.com/cloud-to-cloud/intents/query). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "payload": { "devices": { "123": { "on": true, "online": true }, "456": { "on": true, "online": true, "brightness": 80, "color": { "name": "cerulean", "spectrumRGB": 31655 } } } } } ```',
})

export type QueryResponse = Schema.Schema.Type<typeof QueryResponseSchema>

export const ReportStateAndNotificationDeviceSchema = Schema.Struct({
  notifications: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Notifications metadata for devices. See the **Device NOTIFICATIONS** section of the individual trait [reference guides](https://developers.home.google.com/cloud-to-cloud/traits).',
    }),
  ),
  states: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'States of devices to update. See the **Device STATES** section of the individual trait [reference guides](https://developers.home.google.com/cloud-to-cloud/traits).',
    }),
  ),
}).annotate({ description: 'The states and notifications specific to a device.' })

export type ReportStateAndNotificationDevice = Schema.Schema.Type<
  typeof ReportStateAndNotificationDeviceSchema
>

export const StateAndNotificationPayloadSchema = Schema.Struct({
  devices: Schema.optionalKey(
    ReportStateAndNotificationDeviceSchema.annotate({
      description: 'The devices for updating state and sending notifications.',
    }),
  ),
}).annotate({
  description: 'Payload containing the state and notification information for devices.',
})

export type StateAndNotificationPayload = Schema.Schema.Type<
  typeof StateAndNotificationPayloadSchema
>

export const ReportStateAndNotificationRequestSchema = Schema.Struct({
  agentUserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Third-party user ID.' }),
  ),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier per event (for example, a doorbell press).',
    }),
  ),
  followUpToken: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  payload: Schema.optionalKey(
    StateAndNotificationPayloadSchema.annotate({
      description: 'Required. State of devices to update and notification metadata for devices.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Request ID used for debugging.' }),
  ),
}).annotate({
  description:
    'Request type for the [`ReportStateAndNotification`](#google.home.graph.v1.HomeGraphApiService.ReportStateAndNotification) call. It may include states, notifications, or both. States and notifications are defined per `device_id` (for example, "123" and "456" in the following example). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "agentUserId": "1234", "payload": { "devices": { "states": { "123": { "on": true }, "456": { "on": true, "brightness": 10 } }, } } } ```',
})

export type ReportStateAndNotificationRequest = Schema.Schema.Type<
  typeof ReportStateAndNotificationRequestSchema
>

export const ReportStateAndNotificationResponseSchema = Schema.Struct({
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Request ID copied from ReportStateAndNotificationRequest.',
    }),
  ),
}).annotate({
  description:
    'Response type for the [`ReportStateAndNotification`](#google.home.graph.v1.HomeGraphApiService.ReportStateAndNotification) call.',
})

export type ReportStateAndNotificationResponse = Schema.Schema.Type<
  typeof ReportStateAndNotificationResponseSchema
>

export const RequestSyncDevicesRequestSchema = Schema.Struct({
  agentUserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Third-party user ID.' }),
  ),
  async: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If set, the request will be added to a queue and a response will be returned immediately. This enables concurrent requests for the given `agent_user_id`, but the caller will not receive any error responses.',
    }),
  ),
}).annotate({
  description:
    'Request type for the [`RequestSyncDevices`](#google.home.graph.v1.HomeGraphApiService.RequestSyncDevices) call.',
})

export type RequestSyncDevicesRequest = Schema.Schema.Type<typeof RequestSyncDevicesRequestSchema>

export const RequestSyncDevicesResponseSchema = Schema.Struct({}).annotate({
  description:
    'Response type for the [`RequestSyncDevices`](#google.home.graph.v1.HomeGraphApiService.RequestSyncDevices) call. Intentionally empty upon success. An HTTP response code is returned with more details upon failure.',
})

export type RequestSyncDevicesResponse = Schema.Schema.Type<typeof RequestSyncDevicesResponseSchema>

export const SyncRequestSchema = Schema.Struct({
  agentUserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Third-party user ID.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Request ID used for debugging.' }),
  ),
}).annotate({
  description:
    'Request type for the [`Sync`](#google.home.graph.v1.HomeGraphApiService.Sync) call.',
})

export type SyncRequest = Schema.Schema.Type<typeof SyncRequestSchema>

export const SyncResponsePayloadSchema = Schema.Struct({
  agentUserId: Schema.optionalKey(Schema.String.annotate({ description: 'Third-party user ID' })),
  devices: Schema.optionalKey(
    Schema.Array(DeviceSchema).annotate({
      description: 'Devices associated with the third-party user.',
    }),
  ),
}).annotate({ description: 'Payload containing device information.' })

export type SyncResponsePayload = Schema.Schema.Type<typeof SyncResponsePayloadSchema>

export const SyncResponseSchema = Schema.Struct({
  payload: Schema.optionalKey(
    SyncResponsePayloadSchema.annotate({
      description: 'Devices associated with the third-party user.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Request ID used for debugging. Copied from the request.',
    }),
  ),
}).annotate({
  description:
    'Response type for the [`Sync`](#google.home.graph.v1.HomeGraphApiService.Sync) call. This should follow the same format as the Google smart home `action.devices.SYNC` [response](https://developers.home.google.com/cloud-to-cloud/intents/sync). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "payload": { "agentUserId": "1836.15267389", "devices": [{ "id": "123", "type": "action.devices.types.OUTLET", "traits": [ "action.devices.traits.OnOff" ], "name": { "defaultNames": ["My Outlet 1234"], "name": "Night light", "nicknames": ["wall plug"] }, "willReportState": false, "deviceInfo": { "manufacturer": "lights-out-inc", "model": "hs1234", "hwVersion": "3.2", "swVersion": "11.4" }, "customData": { "fooValue": 74, "barValue": true, "bazValue": "foo" } }] } } ```',
})

export type SyncResponse = Schema.Schema.Type<typeof SyncResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryRequestSchema),
  response: Schema.toStandardSchemaV1(QueryResponseSchema),
})

export const postV1DevicesReportStateAndNotificationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportStateAndNotificationRequestSchema),
  response: Schema.toStandardSchemaV1(ReportStateAndNotificationResponseSchema),
})

export const postV1DevicesRequestSyncHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RequestSyncDevicesRequestSchema),
  response: Schema.toStandardSchemaV1(RequestSyncDevicesResponseSchema),
})

export const postV1DevicesSyncHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SyncRequestSchema),
  response: Schema.toStandardSchemaV1(SyncResponseSchema),
})

export const deleteV1AgentUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ agentUserId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})
