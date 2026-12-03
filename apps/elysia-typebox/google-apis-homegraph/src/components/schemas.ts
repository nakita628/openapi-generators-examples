import { t } from 'elysia'

export const AgentDeviceIdSchema = t.Object(
  { id: t.Optional(t.String({ description: 'Third-party device ID.' })) },
  { description: 'Third-party device ID for one device.' },
)

export const AgentOtherDeviceIdSchema = t.Object(
  {
    agentId: t.Optional(t.String({ description: 'Project ID for your smart home Action.' })),
    deviceId: t.Optional(t.String({ description: 'Unique third-party device ID.' })),
  },
  { description: 'Alternate third-party device ID.' },
)

export const DeviceInfoSchema = t.Object(
  {
    hwVersion: t.Optional(t.String({ description: 'Device hardware version.' })),
    manufacturer: t.Optional(t.String({ description: 'Device manufacturer.' })),
    model: t.Optional(t.String({ description: 'Device model.' })),
    swVersion: t.Optional(t.String({ description: 'Device software version.' })),
  },
  { description: 'Device information.' },
)

export const DeviceNamesSchema = t.Object(
  {
    defaultNames: t.Optional(
      t.Array(t.String(), {
        description:
          'List of names provided by the manufacturer rather than the user, such as serial numbers, SKUs, etc.',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'Primary name of the device, generally provided by the user.' }),
    ),
    nicknames: t.Optional(
      t.Array(t.String(), { description: 'Additional names provided by the user for the device.' }),
    ),
  },
  { description: 'Identifiers used to describe the device.' },
)

export const DeviceSchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Attributes for the traits supported by the device.',
      }),
    ),
    customData: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Custom device attributes stored in Home Graph and provided to your smart home Action in each [QUERY](https://developers.home.google.com/cloud-to-cloud/intents/query) and [EXECUTE](https://developers.home.google.com/cloud-to-cloud/intents/execute) intent. Data in this object has a few constraints: No sensitive information, including but not limited to Personally Identifiable Information.',
      }),
    ),
    deviceInfo: t.Optional(DeviceInfoSchema),
    id: t.Optional(t.String({ description: 'Third-party device ID.' })),
    name: t.Optional(DeviceNamesSchema),
    notificationSupportedByAgent: t.Optional(
      t.Boolean({
        description:
          'Indicates whether your smart home Action will report notifications to Google for this device via ReportStateAndNotification. If your smart home Action enables users to control device notifications, you should update this field and call RequestSyncDevices.',
      }),
    ),
    otherDeviceIds: t.Optional(
      t.Array(AgentOtherDeviceIdSchema, {
        description:
          'Alternate IDs associated with this device. This is used to identify cloud synced devices enabled for [local fulfillment](https://developers.home.google.com/local-home/overview).',
      }),
    ),
    roomHint: t.Optional(
      t.String({
        description:
          'Suggested name for the room where this device is installed. Google attempts to use this value during user setup.',
      }),
    ),
    structureHint: t.Optional(
      t.String({
        description:
          'Suggested name for the structure where this device is installed. Google attempts to use this value during user setup.',
      }),
    ),
    traits: t.Optional(
      t.Array(t.String(), {
        description:
          'Traits supported by the device. See [device traits](https://developers.home.google.com/cloud-to-cloud/traits).',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Hardware type of the device. See [device types](https://developers.home.google.com/cloud-to-cloud/guides).',
      }),
    ),
    willReportState: t.Optional(
      t.Boolean({
        description:
          'Indicates whether your smart home Action will report state of this device to Google via ReportStateAndNotification.',
      }),
    ),
  },
  { description: 'Third-party device definition.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const QueryRequestPayloadSchema = t.Object(
  {
    devices: t.Optional(
      t.Array(AgentDeviceIdSchema, {
        description: 'Third-party device IDs for which to get the device states.',
      }),
    ),
  },
  { description: 'Payload containing device IDs.' },
)

export const QueryRequestInputSchema = t.Object(
  { payload: t.Optional(QueryRequestPayloadSchema) },
  { description: 'Device ID inputs to QueryRequest.' },
)

export const QueryRequestSchema = t.Object(
  {
    agentUserId: t.Optional(t.String({ description: 'Required. Third-party user ID.' })),
    inputs: t.Optional(
      t.Array(QueryRequestInputSchema, {
        description:
          'Required. Inputs containing third-party device IDs for which to get the device states.',
      }),
    ),
    requestId: t.Optional(t.String({ description: 'Request ID used for debugging.' })),
  },
  {
    description:
      'Request type for the [`Query`](#google.home.graph.v1.HomeGraphApiService.Query) call.',
  },
)

export const QueryResponsePayloadSchema = t.Object(
  {
    devices: t.Optional(
      t.Record(t.String(), t.Record(t.String(), t.Unknown()), {
        description:
          'States of the devices. Map of third-party device ID to struct of device states.',
      }),
    ),
  },
  { description: 'Payload containing device states information.' },
)

export const QueryResponseSchema = t.Object(
  {
    payload: t.Optional(QueryResponsePayloadSchema),
    requestId: t.Optional(
      t.String({ description: 'Request ID used for debugging. Copied from the request.' }),
    ),
  },
  {
    description:
      'Response type for the [`Query`](#google.home.graph.v1.HomeGraphApiService.Query) call. This should follow the same format as the Google smart home `action.devices.QUERY` [response](https://developers.home.google.com/cloud-to-cloud/intents/query). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "payload": { "devices": { "123": { "on": true, "online": true }, "456": { "on": true, "online": true, "brightness": 80, "color": { "name": "cerulean", "spectrumRGB": 31655 } } } } } ```',
  },
)

export const ReportStateAndNotificationDeviceSchema = t.Object(
  {
    notifications: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Notifications metadata for devices. See the **Device NOTIFICATIONS** section of the individual trait [reference guides](https://developers.home.google.com/cloud-to-cloud/traits).',
      }),
    ),
    states: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'States of devices to update. See the **Device STATES** section of the individual trait [reference guides](https://developers.home.google.com/cloud-to-cloud/traits).',
      }),
    ),
  },
  { description: 'The states and notifications specific to a device.' },
)

export const StateAndNotificationPayloadSchema = t.Object(
  { devices: t.Optional(ReportStateAndNotificationDeviceSchema) },
  { description: 'Payload containing the state and notification information for devices.' },
)

export const ReportStateAndNotificationRequestSchema = t.Object(
  {
    agentUserId: t.Optional(t.String({ description: 'Required. Third-party user ID.' })),
    eventId: t.Optional(
      t.String({ description: 'Unique identifier per event (for example, a doorbell press).' }),
    ),
    followUpToken: t.Optional(t.String({ description: 'Deprecated.' })),
    payload: t.Optional(StateAndNotificationPayloadSchema),
    requestId: t.Optional(t.String({ description: 'Request ID used for debugging.' })),
  },
  {
    description:
      'Request type for the [`ReportStateAndNotification`](#google.home.graph.v1.HomeGraphApiService.ReportStateAndNotification) call. It may include states, notifications, or both. States and notifications are defined per `device_id` (for example, "123" and "456" in the following example). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "agentUserId": "1234", "payload": { "devices": { "states": { "123": { "on": true }, "456": { "on": true, "brightness": 10 } }, } } } ```',
  },
)

export const ReportStateAndNotificationResponseSchema = t.Object(
  {
    requestId: t.Optional(
      t.String({ description: 'Request ID copied from ReportStateAndNotificationRequest.' }),
    ),
  },
  {
    description:
      'Response type for the [`ReportStateAndNotification`](#google.home.graph.v1.HomeGraphApiService.ReportStateAndNotification) call.',
  },
)

export const RequestSyncDevicesRequestSchema = t.Object(
  {
    agentUserId: t.Optional(t.String({ description: 'Required. Third-party user ID.' })),
    async: t.Optional(
      t.Boolean({
        description:
          'Optional. If set, the request will be added to a queue and a response will be returned immediately. This enables concurrent requests for the given `agent_user_id`, but the caller will not receive any error responses.',
      }),
    ),
  },
  {
    description:
      'Request type for the [`RequestSyncDevices`](#google.home.graph.v1.HomeGraphApiService.RequestSyncDevices) call.',
  },
)

export const RequestSyncDevicesResponseSchema = t.Object(
  {},
  {
    description:
      'Response type for the [`RequestSyncDevices`](#google.home.graph.v1.HomeGraphApiService.RequestSyncDevices) call. Intentionally empty upon success. An HTTP response code is returned with more details upon failure.',
  },
)

export const SyncRequestSchema = t.Object(
  {
    agentUserId: t.Optional(t.String({ description: 'Required. Third-party user ID.' })),
    requestId: t.Optional(t.String({ description: 'Request ID used for debugging.' })),
  },
  {
    description:
      'Request type for the [`Sync`](#google.home.graph.v1.HomeGraphApiService.Sync) call.',
  },
)

export const SyncResponsePayloadSchema = t.Object(
  {
    agentUserId: t.Optional(t.String({ description: 'Third-party user ID' })),
    devices: t.Optional(
      t.Array(DeviceSchema, { description: 'Devices associated with the third-party user.' }),
    ),
  },
  { description: 'Payload containing device information.' },
)

export const SyncResponseSchema = t.Object(
  {
    payload: t.Optional(SyncResponsePayloadSchema),
    requestId: t.Optional(
      t.String({ description: 'Request ID used for debugging. Copied from the request.' }),
    ),
  },
  {
    description:
      'Response type for the [`Sync`](#google.home.graph.v1.HomeGraphApiService.Sync) call. This should follow the same format as the Google smart home `action.devices.SYNC` [response](https://developers.home.google.com/cloud-to-cloud/intents/sync). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "payload": { "agentUserId": "1836.15267389", "devices": [{ "id": "123", "type": "action.devices.types.OUTLET", "traits": [ "action.devices.traits.OnOff" ], "name": { "defaultNames": ["My Outlet 1234"], "name": "Night light", "nicknames": ["wall plug"] }, "willReportState": false, "deviceInfo": { "manufacturer": "lights-out-inc", "model": "hs1234", "hwVersion": "3.2", "swVersion": "11.4" }, "customData": { "fooValue": 74, "barValue": true, "bazValue": "foo" } }] } } ```',
  },
)
