import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AgentDeviceIdSchema = z
  .object({ id: z.string().meta({ description: 'Third-party device ID.' }).exactOptional() })
  .meta({ description: 'Third-party device ID for one device.' })

export type AgentDeviceId = z.infer<typeof AgentDeviceIdSchema>

export const AgentOtherDeviceIdSchema = z
  .object({
    agentId: z
      .string()
      .meta({ description: 'Project ID for your smart home Action.' })
      .exactOptional(),
    deviceId: z.string().meta({ description: 'Unique third-party device ID.' }).exactOptional(),
  })
  .meta({ description: 'Alternate third-party device ID.' })

export type AgentOtherDeviceId = z.infer<typeof AgentOtherDeviceIdSchema>

export const DeviceInfoSchema = z
  .object({
    hwVersion: z.string().meta({ description: 'Device hardware version.' }).exactOptional(),
    manufacturer: z.string().meta({ description: 'Device manufacturer.' }).exactOptional(),
    model: z.string().meta({ description: 'Device model.' }).exactOptional(),
    swVersion: z.string().meta({ description: 'Device software version.' }).exactOptional(),
  })
  .meta({ description: 'Device information.' })

export type DeviceInfo = z.infer<typeof DeviceInfoSchema>

export const DeviceNamesSchema = z
  .object({
    defaultNames: z
      .array(z.string())
      .meta({
        description:
          'List of names provided by the manufacturer rather than the user, such as serial numbers, SKUs, etc.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Primary name of the device, generally provided by the user.' })
      .exactOptional(),
    nicknames: z
      .array(z.string())
      .meta({ description: 'Additional names provided by the user for the device.' })
      .exactOptional(),
  })
  .meta({ description: 'Identifiers used to describe the device.' })

export type DeviceNames = z.infer<typeof DeviceNamesSchema>

export const DeviceSchema = z
  .object({
    attributes: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Attributes for the traits supported by the device.' })
      .exactOptional(),
    customData: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Custom device attributes stored in Home Graph and provided to your smart home Action in each [QUERY](https://developers.home.google.com/cloud-to-cloud/intents/query) and [EXECUTE](https://developers.home.google.com/cloud-to-cloud/intents/execute) intent. Data in this object has a few constraints: No sensitive information, including but not limited to Personally Identifiable Information.',
      })
      .exactOptional(),
    deviceInfo: DeviceInfoSchema.meta({
      description: 'Device manufacturer, model, hardware version, and software version.',
    }).exactOptional(),
    id: z.string().meta({ description: 'Third-party device ID.' }).exactOptional(),
    name: DeviceNamesSchema.meta({
      description: 'Names given to this device by your smart home Action.',
    }).exactOptional(),
    notificationSupportedByAgent: z
      .boolean()
      .meta({
        description:
          'Indicates whether your smart home Action will report notifications to Google for this device via ReportStateAndNotification. If your smart home Action enables users to control device notifications, you should update this field and call RequestSyncDevices.',
      })
      .exactOptional(),
    otherDeviceIds: z
      .array(AgentOtherDeviceIdSchema)
      .meta({
        description:
          'Alternate IDs associated with this device. This is used to identify cloud synced devices enabled for [local fulfillment](https://developers.home.google.com/local-home/overview).',
      })
      .exactOptional(),
    roomHint: z
      .string()
      .meta({
        description:
          'Suggested name for the room where this device is installed. Google attempts to use this value during user setup.',
      })
      .exactOptional(),
    structureHint: z
      .string()
      .meta({
        description:
          'Suggested name for the structure where this device is installed. Google attempts to use this value during user setup.',
      })
      .exactOptional(),
    traits: z
      .array(z.string())
      .meta({
        description:
          'Traits supported by the device. See [device traits](https://developers.home.google.com/cloud-to-cloud/traits).',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Hardware type of the device. See [device types](https://developers.home.google.com/cloud-to-cloud/guides).',
      })
      .exactOptional(),
    willReportState: z
      .boolean()
      .meta({
        description:
          'Indicates whether your smart home Action will report state of this device to Google via ReportStateAndNotification.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Third-party device definition.' })

export type Device = z.infer<typeof DeviceSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const QueryRequestPayloadSchema = z
  .object({
    devices: z
      .array(AgentDeviceIdSchema)
      .meta({ description: 'Third-party device IDs for which to get the device states.' })
      .exactOptional(),
  })
  .meta({ description: 'Payload containing device IDs.' })

export type QueryRequestPayload = z.infer<typeof QueryRequestPayloadSchema>

export const QueryRequestInputSchema = z
  .object({
    payload: QueryRequestPayloadSchema.meta({
      description: 'Payload containing third-party device IDs.',
    }).exactOptional(),
  })
  .meta({ description: 'Device ID inputs to QueryRequest.' })

export type QueryRequestInput = z.infer<typeof QueryRequestInputSchema>

export const QueryRequestSchema = z
  .object({
    agentUserId: z.string().meta({ description: 'Required. Third-party user ID.' }).exactOptional(),
    inputs: z
      .array(QueryRequestInputSchema)
      .meta({
        description:
          'Required. Inputs containing third-party device IDs for which to get the device states.',
      })
      .exactOptional(),
    requestId: z.string().meta({ description: 'Request ID used for debugging.' }).exactOptional(),
  })
  .meta({
    description:
      'Request type for the [`Query`](#google.home.graph.v1.HomeGraphApiService.Query) call.',
  })

export type QueryRequest = z.infer<typeof QueryRequestSchema>

export const QueryResponsePayloadSchema = z
  .object({
    devices: z
      .record(
        z.string(),
        z.record(z.string(), z.any().meta({ description: 'Properties of the object.' })),
      )
      .meta({
        description:
          'States of the devices. Map of third-party device ID to struct of device states.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload containing device states information.' })

export type QueryResponsePayload = z.infer<typeof QueryResponsePayloadSchema>

export const QueryResponseSchema = z
  .object({
    payload: QueryResponsePayloadSchema.meta({
      description: 'Device states for the devices given in the request.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'Request ID used for debugging. Copied from the request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response type for the [`Query`](#google.home.graph.v1.HomeGraphApiService.Query) call. This should follow the same format as the Google smart home `action.devices.QUERY` [response](https://developers.home.google.com/cloud-to-cloud/intents/query). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "payload": { "devices": { "123": { "on": true, "online": true }, "456": { "on": true, "online": true, "brightness": 80, "color": { "name": "cerulean", "spectrumRGB": 31655 } } } } } ```',
  })

export type QueryResponse = z.infer<typeof QueryResponseSchema>

export const ReportStateAndNotificationDeviceSchema = z
  .object({
    notifications: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Notifications metadata for devices. See the **Device NOTIFICATIONS** section of the individual trait [reference guides](https://developers.home.google.com/cloud-to-cloud/traits).',
      })
      .exactOptional(),
    states: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'States of devices to update. See the **Device STATES** section of the individual trait [reference guides](https://developers.home.google.com/cloud-to-cloud/traits).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The states and notifications specific to a device.' })

export type ReportStateAndNotificationDevice = z.infer<
  typeof ReportStateAndNotificationDeviceSchema
>

export const StateAndNotificationPayloadSchema = z
  .object({
    devices: ReportStateAndNotificationDeviceSchema.meta({
      description: 'The devices for updating state and sending notifications.',
    }).exactOptional(),
  })
  .meta({ description: 'Payload containing the state and notification information for devices.' })

export type StateAndNotificationPayload = z.infer<typeof StateAndNotificationPayloadSchema>

export const ReportStateAndNotificationRequestSchema = z
  .object({
    agentUserId: z.string().meta({ description: 'Required. Third-party user ID.' }).exactOptional(),
    eventId: z
      .string()
      .meta({ description: 'Unique identifier per event (for example, a doorbell press).' })
      .exactOptional(),
    followUpToken: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
    payload: StateAndNotificationPayloadSchema.meta({
      description: 'Required. State of devices to update and notification metadata for devices.',
    }).exactOptional(),
    requestId: z.string().meta({ description: 'Request ID used for debugging.' }).exactOptional(),
  })
  .meta({
    description:
      'Request type for the [`ReportStateAndNotification`](#google.home.graph.v1.HomeGraphApiService.ReportStateAndNotification) call. It may include states, notifications, or both. States and notifications are defined per `device_id` (for example, "123" and "456" in the following example). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "agentUserId": "1234", "payload": { "devices": { "states": { "123": { "on": true }, "456": { "on": true, "brightness": 10 } }, } } } ```',
  })

export type ReportStateAndNotificationRequest = z.infer<
  typeof ReportStateAndNotificationRequestSchema
>

export const ReportStateAndNotificationResponseSchema = z
  .object({
    requestId: z
      .string()
      .meta({ description: 'Request ID copied from ReportStateAndNotificationRequest.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response type for the [`ReportStateAndNotification`](#google.home.graph.v1.HomeGraphApiService.ReportStateAndNotification) call.',
  })

export type ReportStateAndNotificationResponse = z.infer<
  typeof ReportStateAndNotificationResponseSchema
>

export const RequestSyncDevicesRequestSchema = z
  .object({
    agentUserId: z.string().meta({ description: 'Required. Third-party user ID.' }).exactOptional(),
    async: z
      .boolean()
      .meta({
        description:
          'Optional. If set, the request will be added to a queue and a response will be returned immediately. This enables concurrent requests for the given `agent_user_id`, but the caller will not receive any error responses.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request type for the [`RequestSyncDevices`](#google.home.graph.v1.HomeGraphApiService.RequestSyncDevices) call.',
  })

export type RequestSyncDevicesRequest = z.infer<typeof RequestSyncDevicesRequestSchema>

export const RequestSyncDevicesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response type for the [`RequestSyncDevices`](#google.home.graph.v1.HomeGraphApiService.RequestSyncDevices) call. Intentionally empty upon success. An HTTP response code is returned with more details upon failure.',
  })

export type RequestSyncDevicesResponse = z.infer<typeof RequestSyncDevicesResponseSchema>

export const SyncRequestSchema = z
  .object({
    agentUserId: z.string().meta({ description: 'Required. Third-party user ID.' }).exactOptional(),
    requestId: z.string().meta({ description: 'Request ID used for debugging.' }).exactOptional(),
  })
  .meta({
    description:
      'Request type for the [`Sync`](#google.home.graph.v1.HomeGraphApiService.Sync) call.',
  })

export type SyncRequest = z.infer<typeof SyncRequestSchema>

export const SyncResponsePayloadSchema = z
  .object({
    agentUserId: z.string().meta({ description: 'Third-party user ID' }).exactOptional(),
    devices: z
      .array(DeviceSchema)
      .meta({ description: 'Devices associated with the third-party user.' })
      .exactOptional(),
  })
  .meta({ description: 'Payload containing device information.' })

export type SyncResponsePayload = z.infer<typeof SyncResponsePayloadSchema>

export const SyncResponseSchema = z
  .object({
    payload: SyncResponsePayloadSchema.meta({
      description: 'Devices associated with the third-party user.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'Request ID used for debugging. Copied from the request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response type for the [`Sync`](#google.home.graph.v1.HomeGraphApiService.Sync) call. This should follow the same format as the Google smart home `action.devices.SYNC` [response](https://developers.home.google.com/cloud-to-cloud/intents/sync). Example: ```json { "requestId": "ff36a3cc-ec34-11e6-b1a0-64510650abcf", "payload": { "agentUserId": "1836.15267389", "devices": [{ "id": "123", "type": "action.devices.types.OUTLET", "traits": [ "action.devices.traits.OnOff" ], "name": { "defaultNames": ["My Outlet 1234"], "name": "Night light", "nicknames": ["wall plug"] }, "willReportState": false, "deviceInfo": { "manufacturer": "lights-out-inc", "model": "hs1234", "hwVersion": "3.2", "swVersion": "11.4" }, "customData": { "fooValue": 74, "barValue": true, "bazValue": "foo" } }] } } ```',
  })

export type SyncResponse = z.infer<typeof SyncResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: QueryRequestSchema,
  response: QueryResponseSchema,
})

export const postV1DevicesReportStateAndNotificationHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReportStateAndNotificationRequestSchema,
  response: ReportStateAndNotificationResponseSchema,
})

export const postV1DevicesRequestSyncHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RequestSyncDevicesRequestSchema,
  response: RequestSyncDevicesResponseSchema,
})

export const postV1DevicesSyncHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SyncRequestSchema,
  response: SyncResponseSchema,
})

export const deleteV1AgentUserIdHandler = defineHandler({
  param: z.object({ agentUserId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  response: EmptySchema,
})
