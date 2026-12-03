import { t, type UnwrapSchema } from 'elysia'
import {
  AbpV10XSchema,
  AbpV11Schema,
  DevEuiSchema,
  DeviceProfileIdSchema,
  FPortsSchema,
  LoRaWANSendDataToDeviceSchema,
  OtaaV10XSchema,
  OtaaV11Schema,
  ServiceProfileIdSchema,
  SidewalkSendDataToDeviceSchema,
  TagSchema,
  UpdateAbpV10XSchema,
  UpdateAbpV11Schema,
  UpdateFPortsSchema,
} from '../../components/schemas'

export const WirelessDevicesModel = {
  AssociateWirelessDeviceWithThingParams: t.Object({
    Identifier: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  AssociateWirelessDeviceWithThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateWirelessDeviceWithThingBody: t.Object({
    ThingArn: t.String({
      description: 'The ARN of the thing to associate with the wireless device.',
    }),
  }),
  DisassociateWirelessDeviceFromThingParams: t.Object({
    Identifier: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  DisassociateWirelessDeviceFromThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListWirelessDevicesQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 250,
        description: 'The maximum number of results to return in this operation.',
      }),
    ),
    nextToken: t.Optional(t.String({ maxLength: 4096 })),
    destinationName: t.Optional(t.String({ pattern: '[a-zA-Z0-9-_]+', maxLength: 128 })),
    deviceProfileId: t.Optional(t.String({ maxLength: 256 })),
    serviceProfileId: t.Optional(t.String({ maxLength: 256 })),
    wirelessDeviceType: t.Optional(t.UnionEnum(['Sidewalk', 'LoRaWAN'], { default: undefined })),
    fuotaTaskId: t.Optional(t.String({ maxLength: 256, description: 'The ID of a FUOTA task.' })),
    multicastGroupId: t.Optional(
      t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListWirelessDevicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWirelessDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWirelessDeviceBody: t.Object({
    Type: t.UnionEnum(['Sidewalk', 'LoRaWAN'], {
      description: 'The wireless device type.',
      default: undefined,
    }),
    Name: t.Optional(t.String({ maxLength: 256, description: 'The name of the new resource.' })),
    Description: t.Optional(
      t.String({ maxLength: 2048, description: 'The description of the new resource.' }),
    ),
    DestinationName: t.String({
      pattern: '[a-zA-Z0-9-_]+',
      maxLength: 128,
      description: 'The name of the destination to assign to the new wireless device.',
    }),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      }),
    ),
    LoRaWAN: t.Optional(
      t.Object(
        {
          DevEui: t.Optional(t.Intersect([DevEuiSchema, t.Unknown()])),
          DeviceProfileId: t.Optional(t.Intersect([DeviceProfileIdSchema, t.Unknown()])),
          ServiceProfileId: t.Optional(t.Intersect([ServiceProfileIdSchema, t.Unknown()])),
          OtaaV1_1: t.Optional(t.Intersect([OtaaV11Schema, t.Unknown()])),
          OtaaV1_0_x: t.Optional(t.Intersect([OtaaV10XSchema, t.Unknown()])),
          AbpV1_1: t.Optional(t.Intersect([AbpV11Schema, t.Unknown()])),
          AbpV1_0_x: t.Optional(t.Intersect([AbpV10XSchema, t.Unknown()])),
          FPorts: t.Optional(FPortsSchema),
        },
        { description: 'LoRaWAN object for create functions.' },
      ),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
    ),
    Positioning: t.Optional(
      t.UnionEnum(['Enabled', 'Disabled'], {
        description:
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        default: undefined,
      }),
    ),
    Sidewalk: t.Optional(
      t.Object(
        { DeviceProfileId: t.Optional(t.Intersect([DeviceProfileIdSchema, t.Unknown()])) },
        { description: 'Sidewalk object for creating a wireless device.' },
      ),
    ),
  }),
  DeleteQueuedMessagesParams: t.Object({
    Identifier: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  DeleteQueuedMessagesQuery: t.Object({
    messageId: t.String(),
    WirelessDeviceType: t.Optional(t.UnionEnum(['Sidewalk', 'LoRaWAN'], { default: undefined })),
  }),
  DeleteQueuedMessagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteWirelessDeviceParams: t.Object({
    Identifier: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  DeleteWirelessDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWirelessDeviceParams: t.Object({
    Identifier: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  UpdateWirelessDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWirelessDeviceBody: t.Object({
    DestinationName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9-_]+',
        maxLength: 128,
        description: 'The name of the new destination for the device.',
      }),
    ),
    Name: t.Optional(t.String({ maxLength: 256, description: 'The new name of the resource.' })),
    Description: t.Optional(
      t.String({ maxLength: 2048, description: 'The description of the new resource.' }),
    ),
    LoRaWAN: t.Optional(
      t.Object(
        {
          DeviceProfileId: t.Optional(t.Intersect([DeviceProfileIdSchema, t.Unknown()])),
          ServiceProfileId: t.Optional(t.Intersect([ServiceProfileIdSchema, t.Unknown()])),
          AbpV1_1: t.Optional(t.Intersect([UpdateAbpV11Schema, t.Unknown()])),
          AbpV1_0_x: t.Optional(t.Intersect([UpdateAbpV10XSchema, t.Unknown()])),
          FPorts: t.Optional(t.Intersect([UpdateFPortsSchema, t.Unknown()])),
        },
        { description: 'LoRaWAN object for update functions.' },
      ),
    ),
    Positioning: t.Optional(
      t.UnionEnum(['Enabled', 'Disabled'], {
        description:
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        default: undefined,
      }),
    ),
  }),
  DeregisterWirelessDeviceParams: t.Object({ Identifier: t.String({ maxLength: 256 }) }),
  DeregisterWirelessDeviceQuery: t.Object({
    WirelessDeviceType: t.Optional(t.UnionEnum(['Sidewalk', 'LoRaWAN'], { default: undefined })),
  }),
  DeregisterWirelessDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetWirelessDeviceStatisticsParams: t.Object({
    Identifier: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  GetWirelessDeviceStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListQueuedMessagesParams: t.Object({
    Identifier: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  ListQueuedMessagesQuery: t.Object({
    nextToken: t.Optional(t.String({ maxLength: 4096 })),
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 250,
        description: 'The maximum number of results to return in this operation.',
      }),
    ),
    WirelessDeviceType: t.Optional(t.UnionEnum(['Sidewalk', 'LoRaWAN'], { default: undefined })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListQueuedMessagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendDataToWirelessDeviceParams: t.Object({
    Identifier: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  SendDataToWirelessDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendDataToWirelessDeviceBody: t.Object({
    TransmitMode: t.Integer({
      minimum: 0,
      maximum: 1,
      description:
        'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
    }),
    PayloadData: t.String({
      pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
      maxLength: 2048,
      description: 'The binary to be sent to the end device, encoded in base64.',
    }),
    WirelessMetadata: t.Optional(
      t.Object(
        {
          LoRaWAN: t.Optional(t.Intersect([LoRaWANSendDataToDeviceSchema, t.Unknown()])),
          Sidewalk: t.Optional(t.Intersect([SidewalkSendDataToDeviceSchema, t.Unknown()])),
        },
        { description: 'WirelessMetadata object.' },
      ),
    ),
  }),
  TestWirelessDeviceParams: t.Object({
    Identifier: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  TestWirelessDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type WirelessDevicesModel = {
  [k in keyof typeof WirelessDevicesModel]: UnwrapSchema<(typeof WirelessDevicesModel)[k]>
}
