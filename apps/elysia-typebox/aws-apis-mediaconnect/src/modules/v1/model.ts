import { t, type UnwrapSchema } from 'elysia'
import {
  AddBridgeOutputRequestSchema,
  AddBridgeSourceRequestSchema,
  AddMediaStreamRequestSchema,
  AddOutputRequestSchema,
  AlgorithmSchema,
  EncryptionSchema,
  FailoverModeSchema,
  FmtpRequestSchema,
  GatewayNetworkSchema,
  GrantEntitlementRequestSchema,
  KeyTypeSchema,
  MaintenanceDaySchema,
  MediaStreamOutputConfigurationRequestSchema,
  MediaStreamSourceConfigurationRequestSchema,
  ProtocolSchema,
  SetGatewayBridgeSourceRequestSchema,
  SetSourceRequestSchema,
  SourcePrioritySchema,
  StateSchema,
  VpcInterfaceAttachmentSchema,
  VpcInterfaceRequestSchema,
  IntegerSchema,
  ListOfMediaStreamSourceConfigurationRequestSchema,
  StringSchema,
} from '../../components/schemas'

export const V1Model = {
  AddBridgeOutputsParams: t.Object({ bridgeArn: t.String() }),
  AddBridgeOutputsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddBridgeOutputsBody: t.Object({
    outputs: t.Array(AddBridgeOutputRequestSchema, {
      description: 'The outputs that you want to add to this bridge.',
    }),
  }),
  AddBridgeSourcesParams: t.Object({ bridgeArn: t.String() }),
  AddBridgeSourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddBridgeSourcesBody: t.Object({
    sources: t.Array(AddBridgeSourceRequestSchema, {
      description: 'The sources that you want to add to this bridge.',
    }),
  }),
  AddFlowMediaStreamsParams: t.Object({ flowArn: t.String() }),
  AddFlowMediaStreamsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddFlowMediaStreamsBody: t.Object({
    mediaStreams: t.Array(AddMediaStreamRequestSchema, {
      description: 'The media streams that you want to add to the flow.',
    }),
  }),
  AddFlowOutputsParams: t.Object({ flowArn: t.String() }),
  AddFlowOutputsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddFlowOutputsBody: t.Object({
    outputs: t.Array(AddOutputRequestSchema, {
      description: 'A list of outputs that you want to add.',
    }),
  }),
  AddFlowSourcesParams: t.Object({ flowArn: t.String() }),
  AddFlowSourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddFlowSourcesBody: t.Object({
    sources: t.Array(SetSourceRequestSchema, {
      description: 'A list of sources that you want to add.',
    }),
  }),
  AddFlowVpcInterfacesParams: t.Object({ flowArn: t.String() }),
  AddFlowVpcInterfacesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddFlowVpcInterfacesBody: t.Object({
    vpcInterfaces: t.Array(VpcInterfaceRequestSchema, {
      description: 'A list of VPC interfaces that you want to add.',
    }),
  }),
  ListBridgesQuery: t.Object({
    filterArn: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListBridgesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBridgeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBridgeBody: t.Object({
    egressGatewayBridge: t.Optional(
      t.Object(
        { MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
        {
          description:
            'Create a bridge with the egress bridge type. An egress bridge is a cloud-to-ground bridge. The content comes from an existing MediaConnect flow and is delivered to your premises.',
        },
      ),
    ),
    ingressGatewayBridge: t.Optional(
      t.Object(
        {
          MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          MaxOutputs: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        {
          description:
            'Create a bridge with the ingress bridge type. An ingress bridge is a ground-to-cloud bridge. The content originates at your premises and is delivered to the cloud.',
        },
      ),
    ),
    name: t.String({
      description:
        'The name of the bridge. This name can not be modified after the bridge is created.',
    }),
    outputs: t.Optional(
      t.Array(AddBridgeOutputRequestSchema, {
        description: 'The outputs that you want to add to this bridge.',
      }),
    ),
    placementArn: t.String({ description: 'The bridge placement Amazon Resource Number (ARN).' }),
    sourceFailoverConfig: t.Optional(
      t.Object(
        {
          FailoverMode: t.Optional(t.Intersect([FailoverModeSchema, t.Unknown()])),
          RecoveryWindow: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          SourcePriority: t.Optional(t.Intersect([SourcePrioritySchema, t.Unknown()])),
          State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
        },
        { description: 'The settings for source failover.' },
      ),
    ),
    sources: t.Array(AddBridgeSourceRequestSchema, {
      description: 'The sources that you want to add to this bridge.',
    }),
  }),
  ListFlowsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListFlowsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFlowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFlowBody: t.Object({
    availabilityZone: t.Optional(
      t.String({
        description:
          'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS Region.',
      }),
    ),
    entitlements: t.Optional(
      t.Array(GrantEntitlementRequestSchema, {
        description: 'The entitlements that you want to grant on a flow.',
      }),
    ),
    mediaStreams: t.Optional(
      t.Array(AddMediaStreamRequestSchema, {
        description:
          'The media streams that you want to add to the flow. You can associate these media streams with sources and outputs on the flow.',
      }),
    ),
    name: t.String({ description: 'The name of the flow.' }),
    outputs: t.Optional(
      t.Array(AddOutputRequestSchema, {
        description: 'The outputs that you want to add to this flow.',
      }),
    ),
    source: t.Optional(
      t.Object(
        {
          Decryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
          Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          EntitlementArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          IngestPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          MaxLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          MaxSyncBuffer: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          MediaStreamSourceConfigurations: t.Optional(
            t.Intersect([ListOfMediaStreamSourceConfigurationRequestSchema, t.Unknown()]),
          ),
          MinLatency: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
          SenderControlPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          SenderIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          SourceListenerAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          SourceListenerPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          StreamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          VpcInterfaceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          WhitelistCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          GatewayBridgeSource: t.Optional(
            t.Intersect([SetGatewayBridgeSourceRequestSchema, t.Unknown()]),
          ),
        },
        { description: 'The settings for the source of the flow.' },
      ),
    ),
    sourceFailoverConfig: t.Optional(
      t.Object(
        {
          FailoverMode: t.Optional(t.Intersect([FailoverModeSchema, t.Unknown()])),
          RecoveryWindow: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          SourcePriority: t.Optional(t.Intersect([SourcePrioritySchema, t.Unknown()])),
          State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
        },
        { description: 'The settings for source failover.' },
      ),
    ),
    sources: t.Optional(t.Array(SetSourceRequestSchema, { description: '' })),
    vpcInterfaces: t.Optional(
      t.Array(VpcInterfaceRequestSchema, {
        description: 'The VPC interfaces you want on the flow.',
      }),
    ),
    maintenance: t.Optional(
      t.Object(
        {
          MaintenanceDay: t.Optional(t.Intersect([MaintenanceDaySchema, t.Unknown()])),
          MaintenanceStartHour: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Create maintenance setting for a flow' },
      ),
    ),
  }),
  ListGatewaysQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListGatewaysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateGatewayBody: t.Object({
    egressCidrBlocks: t.Array(StringSchema, {
      description:
        'The range of IP addresses that are allowed to contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
    }),
    name: t.String({
      description:
        'The name of the gateway. This name can not be modified after the gateway is created.',
    }),
    networks: t.Array(GatewayNetworkSchema, {
      description: 'The list of networks that you want to add.',
    }),
  }),
  DescribeBridgeParams: t.Object({ bridgeArn: t.String() }),
  DescribeBridgeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBridgeParams: t.Object({ bridgeArn: t.String() }),
  UpdateBridgeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBridgeBody: t.Object({
    egressGatewayBridge: t.Optional(
      t.Object(
        { MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
        { description: '' },
      ),
    ),
    ingressGatewayBridge: t.Optional(
      t.Object(
        {
          MaxBitrate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          MaxOutputs: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: '' },
      ),
    ),
    sourceFailoverConfig: t.Optional(
      t.Object(
        {
          FailoverMode: t.Optional(t.Intersect([FailoverModeSchema, t.Unknown()])),
          RecoveryWindow: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          SourcePriority: t.Optional(t.Intersect([SourcePrioritySchema, t.Unknown()])),
          State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
        },
        { description: 'The settings for source failover.' },
      ),
    ),
  }),
  DeleteBridgeParams: t.Object({ bridgeArn: t.String() }),
  DeleteBridgeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeFlowParams: t.Object({ flowArn: t.String() }),
  DescribeFlowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFlowParams: t.Object({ flowArn: t.String() }),
  UpdateFlowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFlowBody: t.Object({
    sourceFailoverConfig: t.Optional(
      t.Object(
        {
          FailoverMode: t.Optional(t.Intersect([FailoverModeSchema, t.Unknown()])),
          RecoveryWindow: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          SourcePriority: t.Optional(t.Intersect([SourcePrioritySchema, t.Unknown()])),
          State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
        },
        { description: 'The settings for source failover.' },
      ),
    ),
    maintenance: t.Optional(
      t.Object(
        {
          MaintenanceDay: t.Optional(t.Intersect([MaintenanceDaySchema, t.Unknown()])),
          MaintenanceScheduledDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          MaintenanceStartHour: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Update maintenance setting for a flow' },
      ),
    ),
  }),
  DeleteFlowParams: t.Object({ flowArn: t.String() }),
  DeleteFlowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeGatewayParams: t.Object({ gatewayArn: t.String() }),
  DescribeGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteGatewayParams: t.Object({ gatewayArn: t.String() }),
  DeleteGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeGatewayInstanceParams: t.Object({ gatewayInstanceArn: t.String() }),
  DescribeGatewayInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGatewayInstanceParams: t.Object({ gatewayInstanceArn: t.String() }),
  UpdateGatewayInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGatewayInstanceBody: t.Object({
    bridgePlacement: t.Optional(
      t.UnionEnum(['AVAILABLE', 'LOCKED'], {
        description:
          'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
        default: undefined,
      }),
    ),
  }),
  DeregisterGatewayInstanceParams: t.Object({ gatewayInstanceArn: t.String() }),
  DeregisterGatewayInstanceQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  DeregisterGatewayInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeOfferingParams: t.Object({ offeringArn: t.String() }),
  DescribeOfferingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PurchaseOfferingParams: t.Object({ offeringArn: t.String() }),
  PurchaseOfferingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PurchaseOfferingBody: t.Object({
    reservationName: t.String({
      description: 'The name that you want to use for the reservation.',
    }),
    start: t.String({
      description:
        "The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC). You can specify any date and time between 12:00am on the first day of the current month to the current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.",
    }),
  }),
  DescribeReservationParams: t.Object({ reservationArn: t.String() }),
  DescribeReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GrantFlowEntitlementsParams: t.Object({ flowArn: t.String() }),
  GrantFlowEntitlementsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GrantFlowEntitlementsBody: t.Object({
    entitlements: t.Array(GrantEntitlementRequestSchema, {
      description: 'The list of entitlements that you want to grant.',
    }),
  }),
  ListEntitlementsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListEntitlementsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListGatewayInstancesQuery: t.Object({
    filterArn: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListGatewayInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListOfferingsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListReservationsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListReservationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBridgeOutputParams: t.Object({ bridgeArn: t.String(), outputName: t.String() }),
  UpdateBridgeOutputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBridgeOutputBody: t.Object({
    networkOutput: t.Optional(
      t.Object(
        {
          IpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          NetworkName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
          Ttl: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'Update an existing network output.' },
      ),
    ),
  }),
  RemoveBridgeOutputParams: t.Object({ bridgeArn: t.String(), outputName: t.String() }),
  RemoveBridgeOutputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBridgeSourceParams: t.Object({ bridgeArn: t.String(), sourceName: t.String() }),
  UpdateBridgeSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBridgeSourceBody: t.Object({
    flowSource: t.Optional(
      t.Object(
        {
          FlowArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          FlowVpcInterfaceAttachment: t.Optional(
            t.Intersect([VpcInterfaceAttachmentSchema, t.Unknown()]),
          ),
        },
        { description: 'Update the flow source of the bridge.' },
      ),
    ),
    networkSource: t.Optional(
      t.Object(
        {
          MulticastIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          NetworkName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
        },
        { description: 'Update the network source of the bridge.' },
      ),
    ),
  }),
  RemoveBridgeSourceParams: t.Object({ bridgeArn: t.String(), sourceName: t.String() }),
  RemoveBridgeSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFlowMediaStreamParams: t.Object({ flowArn: t.String(), mediaStreamName: t.String() }),
  UpdateFlowMediaStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFlowMediaStreamBody: t.Object({
    attributes: t.Optional(
      t.Object(
        {
          Fmtp: t.Optional(t.Intersect([FmtpRequestSchema, t.Unknown()])),
          Lang: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Attributes that are related to the media stream.' },
      ),
    ),
    clockRate: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description' })),
    mediaStreamType: t.Optional(
      t.UnionEnum(['video', 'audio', 'ancillary-data'], {
        description: 'The type of media stream.',
        default: undefined,
      }),
    ),
    videoFormat: t.Optional(t.String({ description: 'The resolution of the video.' })),
  }),
  RemoveFlowMediaStreamParams: t.Object({ flowArn: t.String(), mediaStreamName: t.String() }),
  RemoveFlowMediaStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFlowOutputParams: t.Object({ flowArn: t.String(), outputArn: t.String() }),
  UpdateFlowOutputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFlowOutputBody: t.Object({
    cidrAllowList: t.Optional(
      t.Array(StringSchema, {
        description:
          'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
      }),
    ),
    destination: t.Optional(
      t.String({ description: 'The IP address where you want to send the output.' }),
    ),
    encryption: t.Optional(
      t.Object(
        {
          Algorithm: t.Optional(t.Intersect([AlgorithmSchema, t.Unknown()])),
          ConstantInitializationVector: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          DeviceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          KeyType: t.Optional(t.Intersect([KeyTypeSchema, t.Unknown()])),
          Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          SecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Information about the encryption of the flow.' },
      ),
    ),
    maxLatency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
      }),
    ),
    mediaStreamOutputConfigurations: t.Optional(
      t.Array(MediaStreamOutputConfigurationRequestSchema, {
        description:
          'The media streams that are associated with the output, and the parameters for those associations.',
      }),
    ),
    minLatency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
      }),
    ),
    port: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The port to use when content is distributed to this output.',
      }),
    ),
    protocol: t.Optional(
      t.UnionEnum(
        [
          'zixi-push',
          'rtp-fec',
          'rtp',
          'zixi-pull',
          'rist',
          'st2110-jpegxs',
          'cdi',
          'srt-listener',
          'srt-caller',
          'fujitsu-qos',
          'udp',
        ],
        { description: 'The protocol to use for the output.', default: undefined },
      ),
    ),
    remoteId: t.Optional(t.String({ description: 'The remote ID for the Zixi-pull stream.' })),
    senderControlPort: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The port that the flow uses to send outbound requests to initiate connection with the sender.',
      }),
    ),
    senderIpAddress: t.Optional(
      t.String({
        description:
          'The IP address that the flow communicates with to initiate connection with the sender.',
      }),
    ),
    smoothingLatency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
      }),
    ),
    streamId: t.Optional(
      t.String({
        description:
          'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
      }),
    ),
    vpcInterfaceAttachment: t.Optional(
      t.Object(
        { VpcInterfaceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'The settings for attaching a VPC interface to an resource.' },
      ),
    ),
  }),
  RemoveFlowOutputParams: t.Object({ flowArn: t.String(), outputArn: t.String() }),
  RemoveFlowOutputHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFlowSourceParams: t.Object({ flowArn: t.String(), sourceArn: t.String() }),
  UpdateFlowSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFlowSourceBody: t.Object({
    decryption: t.Optional(
      t.Object(
        {
          Algorithm: t.Optional(t.Intersect([AlgorithmSchema, t.Unknown()])),
          ConstantInitializationVector: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          DeviceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          KeyType: t.Optional(t.Intersect([KeyTypeSchema, t.Unknown()])),
          Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          SecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Information about the encryption of the flow.' },
      ),
    ),
    description: t.Optional(
      t.String({
        description:
          'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
      }),
    ),
    entitlementArn: t.Optional(
      t.String({
        description:
          "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
      }),
    ),
    ingestPort: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The port that the flow will be listening on for incoming content.',
      }),
    ),
    maxBitrate: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
      }),
    ),
    maxLatency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
      }),
    ),
    maxSyncBuffer: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The size of the buffer (in milliseconds) to use to sync incoming source data.',
      }),
    ),
    mediaStreamSourceConfigurations: t.Optional(
      t.Array(MediaStreamSourceConfigurationRequestSchema, {
        description:
          'The media streams that are associated with the source, and the parameters for those associations.',
      }),
    ),
    minLatency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
      }),
    ),
    protocol: t.Optional(
      t.UnionEnum(
        [
          'zixi-push',
          'rtp-fec',
          'rtp',
          'zixi-pull',
          'rist',
          'st2110-jpegxs',
          'cdi',
          'srt-listener',
          'srt-caller',
          'fujitsu-qos',
          'udp',
        ],
        { description: 'The protocol that is used by the source.', default: undefined },
      ),
    ),
    senderControlPort: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The port that the flow uses to send outbound requests to initiate connection with the sender.',
      }),
    ),
    senderIpAddress: t.Optional(
      t.String({
        description:
          'The IP address that the flow communicates with to initiate connection with the sender.',
      }),
    ),
    sourceListenerAddress: t.Optional(
      t.String({ description: 'Source IP or domain name for SRT-caller protocol.' }),
    ),
    sourceListenerPort: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Source port for SRT-caller protocol.' }),
    ),
    streamId: t.Optional(
      t.String({
        description:
          'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
      }),
    ),
    vpcInterfaceName: t.Optional(
      t.String({ description: 'The name of the VPC interface to use for this source.' }),
    ),
    whitelistCidr: t.Optional(
      t.String({
        description:
          'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
      }),
    ),
    gatewayBridgeSource: t.Optional(
      t.Object(
        {
          BridgeArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          VpcInterfaceAttachment: t.Optional(
            t.Intersect([VpcInterfaceAttachmentSchema, t.Unknown()]),
          ),
        },
        {
          description: 'The source configuration for cloud flows receiving a stream from a bridge.',
        },
      ),
    ),
  }),
  RemoveFlowSourceParams: t.Object({ flowArn: t.String(), sourceArn: t.String() }),
  RemoveFlowSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RemoveFlowVpcInterfaceParams: t.Object({ flowArn: t.String(), vpcInterfaceName: t.String() }),
  RemoveFlowVpcInterfaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFlowEntitlementParams: t.Object({ entitlementArn: t.String(), flowArn: t.String() }),
  UpdateFlowEntitlementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFlowEntitlementBody: t.Object({
    description: t.Optional(
      t.String({
        description:
          'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
      }),
    ),
    encryption: t.Optional(
      t.Object(
        {
          Algorithm: t.Optional(t.Intersect([AlgorithmSchema, t.Unknown()])),
          ConstantInitializationVector: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          DeviceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          KeyType: t.Optional(t.Intersect([KeyTypeSchema, t.Unknown()])),
          Region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          SecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Information about the encryption of the flow.' },
      ),
    ),
    entitlementStatus: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description:
          'An indication of whether you want to enable the entitlement to allow access, or disable it to stop streaming content to the subscriber’s flow temporarily. If you don’t specify the entitlementStatus field in your request, MediaConnect leaves the value unchanged.',
        default: undefined,
      }),
    ),
    subscribers: t.Optional(
      t.Array(StringSchema, {
        description:
          'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
      }),
    ),
  }),
  RevokeFlowEntitlementParams: t.Object({ entitlementArn: t.String(), flowArn: t.String() }),
  RevokeFlowEntitlementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartFlowParams: t.Object({ flowArn: t.String() }),
  StartFlowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopFlowParams: t.Object({ flowArn: t.String() }),
  StopFlowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBridgeStateParams: t.Object({ bridgeArn: t.String() }),
  UpdateBridgeStateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBridgeStateBody: t.Object({
    desiredState: t.UnionEnum(['ACTIVE', 'STANDBY', 'DELETED'], {
      description: '',
      default: undefined,
    }),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
