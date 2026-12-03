import { t, type UnwrapSchema } from 'elysia'
import {
  BeaconingSchema,
  GatewayEuiSchema,
  GatewayMaxEirpSchema,
  JoinEuiFiltersSchema,
  JoinEuiRangeSchema,
  NetIdSchema,
  NetIdFiltersSchema,
  RfRegionSchema,
  SubBandsSchema,
  TagSchema,
} from '../../components/schemas'

export const WirelessGatewaysModel = {
  GetWirelessGatewayCertificateParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  GetWirelessGatewayCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateWirelessGatewayWithCertificateParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  AssociateWirelessGatewayWithCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateWirelessGatewayWithCertificateBody: t.Object({
    IotCertificateId: t.String({
      minLength: 1,
      maxLength: 4096,
      description: 'The ID of the certificate to associate with the wireless gateway.',
    }),
  }),
  DisassociateWirelessGatewayFromCertificateParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  DisassociateWirelessGatewayFromCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateWirelessGatewayWithThingParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  AssociateWirelessGatewayWithThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateWirelessGatewayWithThingBody: t.Object({
    ThingArn: t.String({
      description: 'The ARN of the thing to associate with the wireless gateway.',
    }),
  }),
  DisassociateWirelessGatewayFromThingParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  DisassociateWirelessGatewayFromThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListWirelessGatewaysQuery: t.Object({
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
  ListWirelessGatewaysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWirelessGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWirelessGatewayBody: t.Object({
    Name: t.Optional(t.String({ maxLength: 256, description: 'The name of the new resource.' })),
    Description: t.Optional(
      t.String({ maxLength: 2048, description: 'The description of the new resource.' }),
    ),
    LoRaWAN: t.Object(
      {
        GatewayEui: t.Optional(t.Intersect([GatewayEuiSchema, t.Unknown()])),
        RfRegion: t.Optional(t.Intersect([RfRegionSchema, t.Unknown()])),
        JoinEuiFilters: t.Optional(JoinEuiFiltersSchema),
        NetIdFilters: t.Optional(NetIdFiltersSchema),
        SubBands: t.Optional(SubBandsSchema),
        Beaconing: t.Optional(t.Intersect([BeaconingSchema, t.Unknown()])),
        MaxEirp: t.Optional(t.Intersect([GatewayMaxEirpSchema, t.Unknown()])),
      },
      { description: 'LoRaWANGateway object.' },
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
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
  }),
  GetWirelessGatewayTaskParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  GetWirelessGatewayTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWirelessGatewayTaskParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  CreateWirelessGatewayTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWirelessGatewayTaskBody: t.Object({
    WirelessGatewayTaskDefinitionId: t.String({
      pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
      maxLength: 36,
      description: 'The ID of the WirelessGatewayTaskDefinition.',
    }),
  }),
  DeleteWirelessGatewayTaskParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  DeleteWirelessGatewayTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteWirelessGatewayParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  DeleteWirelessGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWirelessGatewayParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  UpdateWirelessGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWirelessGatewayBody: t.Object({
    Name: t.Optional(t.String({ maxLength: 256, description: 'The new name of the resource.' })),
    Description: t.Optional(
      t.String({ maxLength: 2048, description: 'The description of the new resource.' }),
    ),
    JoinEuiFilters: t.Optional(
      t.Array(JoinEuiRangeSchema, {
        minItems: 0,
        maxItems: 3,
        description: 'A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.',
      }),
    ),
    NetIdFilters: t.Optional(
      t.Array(NetIdSchema, {
        minItems: 0,
        maxItems: 10,
        description:
          'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
      }),
    ),
    MaxEirp: t.Optional(
      t.Number({ format: 'float', minimum: 0, maximum: 30, description: 'The MaxEIRP value.' }),
    ),
  }),
  GetWirelessGatewayFirmwareInformationParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  GetWirelessGatewayFirmwareInformationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetWirelessGatewayStatisticsParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  GetWirelessGatewayStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type WirelessGatewaysModel = {
  [k in keyof typeof WirelessGatewaysModel]: UnwrapSchema<(typeof WirelessGatewaysModel)[k]>
}
