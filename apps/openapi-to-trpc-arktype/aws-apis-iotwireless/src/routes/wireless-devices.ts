import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AbpV10XSchema,
  AbpV11Schema,
  AssociateWirelessDeviceWithThingResponseSchema,
  CreateWirelessDeviceResponseSchema,
  DeleteQueuedMessagesResponseSchema,
  DeleteWirelessDeviceResponseSchema,
  DeregisterWirelessDeviceResponseSchema,
  DevEuiSchema,
  DeviceProfileIdSchema,
  DisassociateWirelessDeviceFromThingResponseSchema,
  FPortsSchema,
  GetWirelessDeviceResponseSchema,
  GetWirelessDeviceStatisticsResponseSchema,
  ListQueuedMessagesResponseSchema,
  ListWirelessDevicesResponseSchema,
  LoRaWANSendDataToDeviceSchema,
  OtaaV10XSchema,
  OtaaV11Schema,
  SendDataToWirelessDeviceResponseSchema,
  ServiceProfileIdSchema,
  SidewalkSendDataToDeviceSchema,
  TagSchema,
  TestWirelessDeviceResponseSchema,
  UpdateAbpV10XSchema,
  UpdateAbpV11Schema,
  UpdateFPortsSchema,
  UpdateWirelessDeviceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const wirelessDevicesRouter = t.router({
  putWirelessDevicesIdThing: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
        ThingArn: type('string').describe(
          'The ARN of the thing to associate with the wireless device.',
        ),
      }),
    )
    .output(AssociateWirelessDeviceWithThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessDevicesIdThing: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(DisassociateWirelessDeviceFromThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessDevices: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer >= 0 & number.integer <= 250').describe(
          'The maximum number of results to return in this operation.',
        ),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'destinationName?': type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'deviceProfileId?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'serviceProfileId?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'wirelessDeviceType?': "'Sidewalk' | 'LoRaWAN'",
        'fuotaTaskId?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of a FUOTA task.'),
        'multicastGroupId?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListWirelessDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessDevices: t.procedure
    .input(
      type({
        Type: type("'Sidewalk' | 'LoRaWAN'").describe('The wireless device type.'),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the new resource.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        DestinationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the destination to assign to the new wireless device.'),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'LoRaWAN?': type({
          'DevEui?': type(DevEuiSchema).and(type('unknown').describe('The DevEUI value.')),
          'DeviceProfileId?': type(DeviceProfileIdSchema).and(
            type('unknown').describe('The ID of the device profile for the new wireless device.'),
          ),
          'ServiceProfileId?': type(ServiceProfileIdSchema).and(
            type('unknown').describe('The ID of the service profile.'),
          ),
          'OtaaV1_1?': type(OtaaV11Schema).and(
            type('unknown').describe('OTAA device object for v1.1 for create APIs'),
          ),
          'OtaaV1_0_x?': type(OtaaV10XSchema).and(
            type('unknown').describe('OTAA device object for create APIs for v1.0.x'),
          ),
          'AbpV1_1?': type(AbpV11Schema).and(
            type('unknown').describe('ABP device object for create APIs for v1.1'),
          ),
          'AbpV1_0_x?': type(AbpV10XSchema).and(
            type('unknown').describe('LoRaWAN object for create APIs'),
          ),
          'FPorts?': FPortsSchema,
        }).describe('LoRaWAN object for create functions.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        'Positioning?': type("'Enabled' | 'Disabled'").describe(
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        ),
        'Sidewalk?': type({
          'DeviceProfileId?': type(DeviceProfileIdSchema).and(
            type('unknown').describe('The ID of the Sidewalk device profile.'),
          ),
        }).describe('Sidewalk object for creating a wireless device.'),
      }),
    )
    .output(CreateWirelessDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessDevicesIdDataMessageId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
        messageId: 'string',
        'WirelessDeviceType?': "'Sidewalk' | 'LoRaWAN'",
      }),
    )
    .output(DeleteQueuedMessagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessDevicesId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(DeleteWirelessDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessDevicesId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
        'DestinationName?': type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the new destination for the device.'),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The new name of the resource.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'LoRaWAN?': type({
          'DeviceProfileId?': type(DeviceProfileIdSchema).and(
            type('unknown').describe('The ID of the device profile for the wireless device.'),
          ),
          'ServiceProfileId?': type(ServiceProfileIdSchema).and(
            type('unknown').describe('The ID of the service profile.'),
          ),
          'AbpV1_1?': type(UpdateAbpV11Schema).and(
            type('unknown').describe('ABP device object for update APIs for v1.1'),
          ),
          'AbpV1_0_x?': type(UpdateAbpV10XSchema).and(
            type('unknown').describe('ABP device object for update APIs for v1.0.x'),
          ),
          'FPorts?': type(UpdateFPortsSchema).and(
            type('unknown').describe(
              'FPorts object for the positioning information of the device.',
            ),
          ),
        }).describe('LoRaWAN object for update functions.'),
        'Positioning?': type("'Enabled' | 'Disabled'").describe(
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        ),
      }),
    )
    .output(UpdateWirelessDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessDevicesIdentifierDeregister: t.procedure
    .input(
      type({
        Identifier: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'WirelessDeviceType?': "'Sidewalk' | 'LoRaWAN'",
      }),
    )
    .output(DeregisterWirelessDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessDevicesIdentifierIdentifierType: t.procedure
    .input(
      type({
        Identifier: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        identifierType: "'WirelessDeviceId' | 'DevEui' | 'ThingName' | 'SidewalkManufacturingSn'",
      }),
    )
    .output(GetWirelessDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessDevicesIdStatistics: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(GetWirelessDeviceStatisticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessDevicesIdData: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('number.integer >= 0 & number.integer <= 250').describe(
          'The maximum number of results to return in this operation.',
        ),
        'WirelessDeviceType?': "'Sidewalk' | 'LoRaWAN'",
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListQueuedMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessDevicesIdData: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
        TransmitMode: type('number.integer >= 0 & number.integer <= 1').describe(
          'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
        ),
        PayloadData: type('string')
          .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The binary to be sent to the end device, encoded in base64.'),
        'WirelessMetadata?': type({
          'LoRaWAN?': type(LoRaWANSendDataToDeviceSchema).and(
            type('unknown').describe('LoRaWAN device info.'),
          ),
          'Sidewalk?': type(SidewalkSendDataToDeviceSchema).and(
            type('unknown').describe('The Sidewalk account credentials.'),
          ),
        }).describe('WirelessMetadata object.'),
      }),
    )
    .output(SendDataToWirelessDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessDevicesIdTest: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(TestWirelessDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
