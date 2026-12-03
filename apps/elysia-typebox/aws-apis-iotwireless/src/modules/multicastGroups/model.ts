import { t, type UnwrapSchema } from 'elysia'
import {
  DlClassSchema,
  DlDrSchema,
  DlFreqSchema,
  LoRaWANMulticastMetadataSchema,
  PingSlotPeriodSchema,
  SessionStartTimeTimestampSchema,
  SessionTimeoutSchema,
  SupportedRfRegionSchema,
  TagSchema,
} from '../../components/schemas'

export const MulticastGroupsModel = {
  AssociateWirelessDeviceWithMulticastGroupParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
  }),
  AssociateWirelessDeviceWithMulticastGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateWirelessDeviceWithMulticastGroupBody: t.Object({
    WirelessDeviceId: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  GetMulticastGroupSessionParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
  }),
  GetMulticastGroupSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartMulticastGroupSessionParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
  }),
  StartMulticastGroupSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartMulticastGroupSessionBody: t.Object({
    LoRaWAN: t.Object(
      {
        DlDr: t.Optional(DlDrSchema),
        DlFreq: t.Optional(DlFreqSchema),
        SessionStartTime: t.Optional(SessionStartTimeTimestampSchema),
        SessionTimeout: t.Optional(SessionTimeoutSchema),
        PingSlotPeriod: t.Optional(t.Intersect([PingSlotPeriodSchema, t.Unknown()])),
      },
      { description: 'The LoRaWAN information used with the multicast session.' },
    ),
  }),
  CancelMulticastGroupSessionParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
  }),
  CancelMulticastGroupSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListMulticastGroupsQuery: t.Object({
    nextToken: t.Optional(t.String({ maxLength: 4096 })),
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 250,
        description: 'The maximum number of results to return in this operation.',
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMulticastGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMulticastGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMulticastGroupBody: t.Object({
    Name: t.Optional(t.String({ maxLength: 256, description: 'The name of the multicast group.' })),
    Description: t.Optional(
      t.String({ maxLength: 2048, description: 'The description of the new resource.' }),
    ),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      }),
    ),
    LoRaWAN: t.Object(
      { RfRegion: t.Optional(SupportedRfRegionSchema), DlClass: t.Optional(DlClassSchema) },
      { description: 'The LoRaWAN information that is to be used with the multicast group.' },
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
    ),
  }),
  GetMulticastGroupParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
  }),
  GetMulticastGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteMulticastGroupParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
  }),
  DeleteMulticastGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMulticastGroupParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
  }),
  UpdateMulticastGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMulticastGroupBody: t.Object({
    Name: t.Optional(t.String({ maxLength: 256, description: 'The name of the multicast group.' })),
    Description: t.Optional(
      t.String({ maxLength: 2048, description: 'The description of the new resource.' }),
    ),
    LoRaWAN: t.Optional(
      t.Object(
        { RfRegion: t.Optional(SupportedRfRegionSchema), DlClass: t.Optional(DlClassSchema) },
        { description: 'The LoRaWAN information that is to be used with the multicast group.' },
      ),
    ),
  }),
  DisassociateWirelessDeviceFromMulticastGroupParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
    WirelessDeviceId: t.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
  }),
  DisassociateWirelessDeviceFromMulticastGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendDataToMulticastGroupParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
  }),
  SendDataToMulticastGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendDataToMulticastGroupBody: t.Object({
    PayloadData: t.String({
      pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
      maxLength: 2048,
      description: 'The binary to be sent to the end device, encoded in base64.',
    }),
    WirelessMetadata: t.Object(
      { LoRaWAN: t.Optional(LoRaWANMulticastMetadataSchema) },
      { description: 'Wireless metadata that is to be sent to multicast group.' },
    ),
  }),
  StartBulkDisassociateWirelessDeviceFromMulticastGroupParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
  }),
  StartBulkDisassociateWirelessDeviceFromMulticastGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartBulkDisassociateWirelessDeviceFromMulticastGroupBody: t.Object({
    QueryString: t.Optional(
      t.String({
        maxLength: 4096,
        description:
          'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
    ),
  }),
  StartBulkAssociateWirelessDeviceWithMulticastGroupParams: t.Object({
    Id: t.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
  }),
  StartBulkAssociateWirelessDeviceWithMulticastGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartBulkAssociateWirelessDeviceWithMulticastGroupBody: t.Object({
    QueryString: t.Optional(
      t.String({
        maxLength: 4096,
        description:
          'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
    ),
  }),
} as const

export type MulticastGroupsModel = {
  [k in keyof typeof MulticastGroupsModel]: UnwrapSchema<(typeof MulticastGroupsModel)[k]>
}
