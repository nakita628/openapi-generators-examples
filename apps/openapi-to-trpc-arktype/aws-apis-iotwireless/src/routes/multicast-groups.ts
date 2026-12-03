import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociateWirelessDeviceWithMulticastGroupResponseSchema,
  CancelMulticastGroupSessionResponseSchema,
  CreateMulticastGroupResponseSchema,
  DeleteMulticastGroupResponseSchema,
  DisassociateWirelessDeviceFromMulticastGroupResponseSchema,
  DlClassSchema,
  DlDrSchema,
  DlFreqSchema,
  GetMulticastGroupResponseSchema,
  GetMulticastGroupSessionResponseSchema,
  ListMulticastGroupsResponseSchema,
  LoRaWANMulticastMetadataSchema,
  PingSlotPeriodSchema,
  SendDataToMulticastGroupResponseSchema,
  SessionStartTimeTimestampSchema,
  SessionTimeoutSchema,
  StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema,
  StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema,
  StartMulticastGroupSessionResponseSchema,
  SupportedRfRegionSchema,
  TagSchema,
  UpdateMulticastGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const multicastGroupsRouter = t.router({
  putMulticastGroupsIdWirelessDevice: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        WirelessDeviceId: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(AssociateWirelessDeviceWithMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMulticastGroupsIdSession: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
      }),
    )
    .output(GetMulticastGroupSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMulticastGroupsIdSession: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        LoRaWAN: type({
          'DlDr?': DlDrSchema,
          'DlFreq?': DlFreqSchema,
          'SessionStartTime?': SessionStartTimeTimestampSchema,
          'SessionTimeout?': SessionTimeoutSchema,
          'PingSlotPeriod?': type(PingSlotPeriodSchema).and(
            type('unknown').describe('The PingSlotPeriod value.'),
          ),
        }).describe('The LoRaWAN information used with the multicast session.'),
      }),
    )
    .output(StartMulticastGroupSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMulticastGroupsIdSession: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
      }),
    )
    .output(CancelMulticastGroupSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMulticastGroups: t.procedure
    .input(
      type({
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('number.integer >= 0 & number.integer <= 250').describe(
          'The maximum number of results to return in this operation.',
        ),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListMulticastGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMulticastGroups: t.procedure
    .input(
      type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the multicast group.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        LoRaWAN: type({ 'RfRegion?': SupportedRfRegionSchema, 'DlClass?': DlClassSchema }).describe(
          'The LoRaWAN information that is to be used with the multicast group.',
        ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
      }),
    )
    .output(CreateMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMulticastGroupsId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
      }),
    )
    .output(GetMulticastGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMulticastGroupsId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
      }),
    )
    .output(DeleteMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMulticastGroupsId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the multicast group.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'LoRaWAN?': type({
          'RfRegion?': SupportedRfRegionSchema,
          'DlClass?': DlClassSchema,
        }).describe('The LoRaWAN information that is to be used with the multicast group.'),
      }),
    )
    .output(UpdateMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMulticastGroupsIdWirelessDevicesWirelessDeviceId: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        WirelessDeviceId: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(DisassociateWirelessDeviceFromMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMulticastGroupsIdData: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        PayloadData: type('string')
          .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The binary to be sent to the end device, encoded in base64.'),
        WirelessMetadata: type({ 'LoRaWAN?': LoRaWANMulticastMetadataSchema }).describe(
          'Wireless metadata that is to be sent to multicast group.',
        ),
      }),
    )
    .output(SendDataToMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMulticastGroupsIdBulk: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        'QueryString?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe(
            'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
      }),
    )
    .output(StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMulticastGroupsIdBulk: t.procedure
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        'QueryString?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe(
            'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
      }),
    )
    .output(StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
