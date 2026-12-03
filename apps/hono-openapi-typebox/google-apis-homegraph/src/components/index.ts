import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AgentDeviceIdSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'Third-party device ID.' })) },
  { ref: 'AgentDeviceId', description: 'Third-party device ID for one device.' },
)

export type AgentDeviceId = Static<typeof AgentDeviceIdSchema>

export const AgentOtherDeviceIdSchema = Type.Object(
  {
    agentId: Type.Optional(Type.String({ description: 'Project ID for your smart home Action.' })),
    deviceId: Type.Optional(Type.String({ description: 'Unique third-party device ID.' })),
  },
  { ref: 'AgentOtherDeviceId', description: 'Alternate third-party device ID.' },
)

export type AgentOtherDeviceId = Static<typeof AgentOtherDeviceIdSchema>

export const DeviceInfoSchema = Type.Object(
  {
    hwVersion: Type.Optional(Type.String({ description: 'Device hardware version.' })),
    manufacturer: Type.Optional(Type.String({ description: 'Device manufacturer.' })),
    model: Type.Optional(Type.String({ description: 'Device model.' })),
    swVersion: Type.Optional(Type.String({ description: 'Device software version.' })),
  },
  { ref: 'DeviceInfo', description: 'Device information.' },
)

export type DeviceInfo = Static<typeof DeviceInfoSchema>

export const DeviceNamesSchema = Type.Object(
  {
    defaultNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of names provided by the manufacturer rather than the user, such as serial numbers, SKUs, etc.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Primary name of the device, generally provided by the user.' }),
    ),
    nicknames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Additional names provided by the user for the device.',
      }),
    ),
  },
  { ref: 'DeviceNames', description: 'Identifiers used to describe the device.' },
)

export type DeviceNames = Static<typeof DeviceNamesSchema>

export const DeviceSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Attributes for the traits supported by the device.',
      }),
    ),
    customData: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Custom device attributes stored in Home Graph and provided to your smart home Action in each [QUERY](https://developers.home.google.com/cloud-to-cloud/intents/query) and [EXECUTE](https://developers.home.google.com/cloud-to-cloud/intents/execute) intent. Data in this object has a few constraints: No sensitive information, including but not limited to Personally Identifiable Information.',
      }),
    ),
    deviceInfo: Type.Optional(DeviceInfoSchema),
    id: Type.Optional(Type.String({ description: 'Third-party device ID.' })),
    name: Type.Optional(DeviceNamesSchema),
    notificationSupportedByAgent: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether your smart home Action will report notifications to Google for this device via ReportStateAndNotification. If your smart home Action enables users to control device notifications, you should update this field and call RequestSyncDevices.',
      }),
    ),
    otherDeviceIds: Type.Optional(
      Type.Array(AgentOtherDeviceIdSchema, {
        description:
          'Alternate IDs associated with this device. This is used to identify cloud synced devices enabled for [local fulfillment](https://developers.home.google.com/local-home/overview).',
      }),
    ),
    roomHint: Type.Optional(
      Type.String({
        description:
          'Suggested name for the room where this device is installed. Google attempts to use this value during user setup.',
      }),
    ),
    structureHint: Type.Optional(
      Type.String({
        description:
          'Suggested name for the structure where this device is installed. Google attempts to use this value during user setup.',
      }),
    ),
    traits: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Traits supported by the device. See [device traits](https://developers.home.google.com/cloud-to-cloud/traits).',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Hardware type of the device. See [device types](https://developers.home.google.com/cloud-to-cloud/guides).',
      }),
    ),
    willReportState: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether your smart home Action will report state of this device to Google via ReportStateAndNotification.',
      }),
    ),
  },
  { ref: 'Device', description: 'Third-party device definition.' },
)

export type Device = Static<typeof DeviceSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const QueryRequestPayloadSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Array(AgentDeviceIdSchema, {
        description: 'Third-party device IDs for which to get the device states.',
      }),
    ),
  },
  { ref: 'QueryRequestPayload', description: 'Payload containing device IDs.' },
)

export type QueryRequestPayload = Static<typeof QueryRequestPayloadSchema>

export const QueryRequestInputSchema = Type.Object(
  { payload: Type.Optional(QueryRequestPayloadSchema) },
  { ref: 'QueryRequestInput', description: 'Device ID inputs to QueryRequest.' },
)

export type QueryRequestInput = Static<typeof QueryRequestInputSchema>

export const QueryRequestSchema = Type.Object(
  {
    agentUserId: Type.Optional(Type.String({ description: 'Required. Third-party user ID.' })),
    inputs: Type.Optional(
      Type.Array(QueryRequestInputSchema, {
        description:
          'Required. Inputs containing third-party device IDs for which to get the device states.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'Request ID used for debugging.' })),
  },
  {
    ref: 'QueryRequest',
    description:
      'Request type for the [`Query`](#google.home.graph.v1.HomeGraphApiService.Query) call.',
  },
)

export type QueryRequest = Static<typeof QueryRequestSchema>

export const QueryResponsePayloadSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' })),
        {
          description:
            'States of the devices. Map of third-party device ID to struct of device states.',
        },
      ),
    ),
  },
  { ref: 'QueryResponsePayload', description: 'Payload containing device states information.' },
)

export type QueryResponsePayload = Static<typeof QueryResponsePayloadSchema>

export const QueryResponseSchema = Type.Object(
  {
    payload: Type.Optional(QueryResponsePayloadSchema),
    requestId: Type.Optional(
      Type.String({ description: 'Request ID used for debugging. Copied from the request.' }),
    ),
  },
  {
    ref: 'QueryResponse',
    description:
      'Response type for the [`Query`](#google.home.graph.v1.HomeGraphApiService.Query) call. This should follow the same format as the Google smart home `action.devices.QUERY` [response](https://developers.home.google.com/cloud-to-cloud/intents/query). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "payload": { "devices": { "123": { "on": true, "online": true }, "456": { "on": true, "online": true, "brightness": 80, "color": { "name": "cerulean", "spectrumRGB": 31655 } } } } } ```',
  },
)

export type QueryResponse = Static<typeof QueryResponseSchema>

export const ReportStateAndNotificationDeviceSchema = Type.Object(
  {
    notifications: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Notifications metadata for devices. See the **Device NOTIFICATIONS** section of the individual trait [reference guides](https://developers.home.google.com/cloud-to-cloud/traits).',
      }),
    ),
    states: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'States of devices to update. See the **Device STATES** section of the individual trait [reference guides](https://developers.home.google.com/cloud-to-cloud/traits).',
      }),
    ),
  },
  {
    ref: 'ReportStateAndNotificationDevice',
    description: 'The states and notifications specific to a device.',
  },
)

export type ReportStateAndNotificationDevice = Static<typeof ReportStateAndNotificationDeviceSchema>

export const StateAndNotificationPayloadSchema = Type.Object(
  { devices: Type.Optional(ReportStateAndNotificationDeviceSchema) },
  {
    ref: 'StateAndNotificationPayload',
    description: 'Payload containing the state and notification information for devices.',
  },
)

export type StateAndNotificationPayload = Static<typeof StateAndNotificationPayloadSchema>

export const ReportStateAndNotificationRequestSchema = Type.Object(
  {
    agentUserId: Type.Optional(Type.String({ description: 'Required. Third-party user ID.' })),
    eventId: Type.Optional(
      Type.String({ description: 'Unique identifier per event (for example, a doorbell press).' }),
    ),
    followUpToken: Type.Optional(Type.String({ description: 'Deprecated.' })),
    payload: Type.Optional(StateAndNotificationPayloadSchema),
    requestId: Type.Optional(Type.String({ description: 'Request ID used for debugging.' })),
  },
  {
    ref: 'ReportStateAndNotificationRequest',
    description:
      'Request type for the [`ReportStateAndNotification`](#google.home.graph.v1.HomeGraphApiService.ReportStateAndNotification) call. It may include states, notifications, or both. States and notifications are defined per `device_id` (for example, "123" and "456" in the following example). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "agentUserId": "1234", "payload": { "devices": { "states": { "123": { "on": true }, "456": { "on": true, "brightness": 10 } }, } } } ```',
  },
)

export type ReportStateAndNotificationRequest = Static<
  typeof ReportStateAndNotificationRequestSchema
>

export const ReportStateAndNotificationResponseSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.String({ description: 'Request ID copied from ReportStateAndNotificationRequest.' }),
    ),
  },
  {
    ref: 'ReportStateAndNotificationResponse',
    description:
      'Response type for the [`ReportStateAndNotification`](#google.home.graph.v1.HomeGraphApiService.ReportStateAndNotification) call.',
  },
)

export type ReportStateAndNotificationResponse = Static<
  typeof ReportStateAndNotificationResponseSchema
>

export const RequestSyncDevicesRequestSchema = Type.Object(
  {
    agentUserId: Type.Optional(Type.String({ description: 'Required. Third-party user ID.' })),
    async: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If set, the request will be added to a queue and a response will be returned immediately. This enables concurrent requests for the given `agent_user_id`, but the caller will not receive any error responses.',
      }),
    ),
  },
  {
    ref: 'RequestSyncDevicesRequest',
    description:
      'Request type for the [`RequestSyncDevices`](#google.home.graph.v1.HomeGraphApiService.RequestSyncDevices) call.',
  },
)

export type RequestSyncDevicesRequest = Static<typeof RequestSyncDevicesRequestSchema>

export const RequestSyncDevicesResponseSchema = Type.Object(
  {},
  {
    ref: 'RequestSyncDevicesResponse',
    description:
      'Response type for the [`RequestSyncDevices`](#google.home.graph.v1.HomeGraphApiService.RequestSyncDevices) call. Intentionally empty upon success. An HTTP response code is returned with more details upon failure.',
  },
)

export type RequestSyncDevicesResponse = Static<typeof RequestSyncDevicesResponseSchema>

export const SyncRequestSchema = Type.Object(
  {
    agentUserId: Type.Optional(Type.String({ description: 'Required. Third-party user ID.' })),
    requestId: Type.Optional(Type.String({ description: 'Request ID used for debugging.' })),
  },
  {
    ref: 'SyncRequest',
    description:
      'Request type for the [`Sync`](#google.home.graph.v1.HomeGraphApiService.Sync) call.',
  },
)

export type SyncRequest = Static<typeof SyncRequestSchema>

export const SyncResponsePayloadSchema = Type.Object(
  {
    agentUserId: Type.Optional(Type.String({ description: 'Third-party user ID' })),
    devices: Type.Optional(
      Type.Array(DeviceSchema, { description: 'Devices associated with the third-party user.' }),
    ),
  },
  { ref: 'SyncResponsePayload', description: 'Payload containing device information.' },
)

export type SyncResponsePayload = Static<typeof SyncResponsePayloadSchema>

export const SyncResponseSchema = Type.Object(
  {
    payload: Type.Optional(SyncResponsePayloadSchema),
    requestId: Type.Optional(
      Type.String({ description: 'Request ID used for debugging. Copied from the request.' }),
    ),
  },
  {
    ref: 'SyncResponse',
    description:
      'Response type for the [`Sync`](#google.home.graph.v1.HomeGraphApiService.Sync) call. This should follow the same format as the Google smart home `action.devices.SYNC` [response](https://developers.home.google.com/cloud-to-cloud/intents/sync). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "payload": { "agentUserId": "1836.15267389", "devices": [{ "id": "123", "type": "action.devices.types.OUTLET", "traits": [ "action.devices.traits.OnOff" ], "name": { "defaultNames": ["My Outlet 1234"], "name": "Night light", "nicknames": ["wall plug"] }, "willReportState": false, "deviceInfo": { "manufacturer": "lights-out-inc", "model": "hs1234", "hwVersion": "3.2", "swVersion": "11.4" }, "customData": { "fooValue": 74, "barValue": true, "bazValue": "foo" } }] } } ```',
  },
)

export type SyncResponse = Static<typeof SyncResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
