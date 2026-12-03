import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociateConnectPeerResponseSchema,
  AssociateCustomerGatewayResponseSchema,
  AssociateLinkResponseSchema,
  AssociateTransitGatewayConnectPeerResponseSchema,
  ConnectPeerIdSchema,
  ConnectionIdSchema,
  ConstrainedStringSchema,
  CoreNetworkSegmentEdgeIdentifierSchema,
  CreateConnectionResponseSchema,
  CreateDeviceResponseSchema,
  CreateGlobalNetworkResponseSchema,
  CreateLinkResponseSchema,
  CreateSiteResponseSchema,
  CustomerGatewayArnSchema,
  DeleteConnectionResponseSchema,
  DeleteDeviceResponseSchema,
  DeleteGlobalNetworkResponseSchema,
  DeleteLinkResponseSchema,
  DeleteSiteResponseSchema,
  DeregisterTransitGatewayResponseSchema,
  DescribeGlobalNetworksResponseSchema,
  DeviceIdSchema,
  DisassociateConnectPeerResponseSchema,
  DisassociateCustomerGatewayResponseSchema,
  DisassociateLinkResponseSchema,
  DisassociateTransitGatewayConnectPeerResponseSchema,
  FilterValuesSchema,
  GetConnectPeerAssociationsResponseSchema,
  GetConnectionsResponseSchema,
  GetCustomerGatewayAssociationsResponseSchema,
  GetDevicesResponseSchema,
  GetLinkAssociationsResponseSchema,
  GetLinksResponseSchema,
  GetNetworkResourceCountsResponseSchema,
  GetNetworkResourceRelationshipsResponseSchema,
  GetNetworkResourcesResponseSchema,
  GetNetworkRoutesResponseSchema,
  GetNetworkTelemetryResponseSchema,
  GetRouteAnalysisResponseSchema,
  GetSitesResponseSchema,
  GetTransitGatewayConnectPeerAssociationsResponseSchema,
  GetTransitGatewayRegistrationsResponseSchema,
  GlobalNetworkIdSchema,
  IPAddressSchema,
  IntegerSchema,
  LinkIdSchema,
  RegisterTransitGatewayResponseSchema,
  RouteStateSchema,
  RouteTypeSchema,
  SiteIdSchema,
  StartRouteAnalysisResponseSchema,
  SubnetArnSchema,
  TagSchema,
  TransitGatewayArnSchema,
  TransitGatewayAttachmentArnSchema,
  TransitGatewayConnectPeerArnSchema,
  TransitGatewayRouteTableArnSchema,
  UpdateConnectionResponseSchema,
  UpdateDeviceResponseSchema,
  UpdateGlobalNetworkResponseSchema,
  UpdateLinkResponseSchema,
  UpdateNetworkResourceMetadataResponseSchema,
  UpdateSiteResponseSchema,
} from '../components'

const t = initTRPC.create()

export const globalNetworksRouter = t.router({
  getGlobalNetworksGlobalNetworkIdConnectPeerAssociations: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'connectPeerIds?': type(ConnectPeerIdSchema).array(),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetConnectPeerAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdConnectPeerAssociations: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ConnectPeerId: type('string')
          .and(/^connect-peer-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the Connect peer.'),
        DeviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the device.'),
        'LinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link.'),
      }),
    )
    .output(AssociateConnectPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'customerGatewayArns?': type(CustomerGatewayArnSchema).array(),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetCustomerGatewayAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        CustomerGatewayArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The Amazon Resource Name (ARN) of the customer gateway.'),
        DeviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the device.'),
        'LinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link.'),
      }),
    )
    .output(AssociateCustomerGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdLinkAssociations: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'deviceId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'linkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetLinkAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdLinkAssociations: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        DeviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the device.'),
        LinkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link.'),
      }),
    )
    .output(AssociateLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'transitGatewayConnectPeerArns?': type(TransitGatewayConnectPeerArnSchema).array(),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetTransitGatewayConnectPeerAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        TransitGatewayConnectPeerArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The Amazon Resource Name (ARN) of the Connect peer.'),
        DeviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the device.'),
        'LinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link.'),
      }),
    )
    .output(AssociateTransitGatewayConnectPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdConnections: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'connectionIds?': type(ConnectionIdSchema).array(),
        'deviceId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdConnections: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        DeviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the first device in the connection.'),
        ConnectedDeviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the second device in the connection.'),
        'LinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link for the first device.'),
        'ConnectedLinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link for the second device.'),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
          ),
        'Tags?': type(TagSchema)
          .array()
          .describe('The tags to apply to the resource during creation.'),
      }),
    )
    .output(CreateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdDevices: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'deviceIds?': type(DeviceIdSchema).array(),
        'siteId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdDevices: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'AWSLocation?': type({
          'Zone?': type(ConstrainedStringSchema).and(
            type('unknown').describe(
              'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
            ),
          ),
          'SubnetArn?': type(SubnetArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
            ),
          ),
        }).describe('Specifies a location in Amazon Web Services.'),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Type?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The type of the device.'),
        'Vendor?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'Model?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'SerialNumber?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'Location?': type({
          'Address?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The physical address.'),
          ),
          'Latitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The latitude.')),
          'Longitude?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The longitude.'),
          ),
        }).describe('Describes a location.'),
        'SiteId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the site.'),
        'Tags?': type(TagSchema)
          .array()
          .describe('The tags to apply to the resource during creation.'),
      }),
    )
    .output(CreateDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworks: t.procedure
    .input(
      type({
        'globalNetworkIds?': type(GlobalNetworkIdSchema).array(),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(DescribeGlobalNetworksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworks: t.procedure
    .input(
      type({
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Tags?': type(TagSchema)
          .array()
          .describe('The tags to apply to the resource during creation.'),
      }),
    )
    .output(CreateGlobalNetworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdLinks: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'linkIds?': type(LinkIdSchema).array(),
        'siteId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'type?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'provider?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdLinks: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Type?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
          ),
        Bandwidth: type({
          'UploadSpeed?': type(IntegerSchema).and(
            type('unknown').describe('Upload speed in Mbps.'),
          ),
          'DownloadSpeed?': type(IntegerSchema).and(
            type('unknown').describe('Download speed in Mbps.'),
          ),
        }).describe('Describes bandwidth information.'),
        'Provider?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
          ),
        SiteId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the site.'),
        'Tags?': type(TagSchema)
          .array()
          .describe('The tags to apply to the resource during creation.'),
      }),
    )
    .output(CreateLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdSites: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'siteIds?': type(SiteIdSchema).array(),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetSitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdSites: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Location?': type({
          'Address?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The physical address.'),
          ),
          'Latitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The latitude.')),
          'Longitude?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The longitude.'),
          ),
        }).describe('Describes a location.'),
        'Tags?': type(TagSchema)
          .array()
          .describe('The tags to apply to the resource during creation.'),
      }),
    )
    .output(CreateSiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdConnectionsConnectionId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        connectionId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdConnectionsConnectionId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        connectionId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'LinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link for the first device in the connection.'),
        'ConnectedLinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link for the second device in the connection.'),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
          ),
      }),
    )
    .output(UpdateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdDevicesDeviceId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        deviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdDevicesDeviceId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        deviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'AWSLocation?': type({
          'Zone?': type(ConstrainedStringSchema).and(
            type('unknown').describe(
              'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
            ),
          ),
          'SubnetArn?': type(SubnetArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
            ),
          ),
        }).describe('Specifies a location in Amazon Web Services.'),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Type?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The type of the device.'),
        'Vendor?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'Model?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'SerialNumber?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'Location?': type({
          'Address?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The physical address.'),
          ),
          'Latitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The latitude.')),
          'Longitude?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The longitude.'),
          ),
        }).describe('Describes a location.'),
        'SiteId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the site.'),
      }),
    )
    .output(UpdateDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteGlobalNetworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
      }),
    )
    .output(UpdateGlobalNetworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdLinksLinkId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        linkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdLinksLinkId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        linkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Type?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'Bandwidth?': type({
          'UploadSpeed?': type(IntegerSchema).and(
            type('unknown').describe('Upload speed in Mbps.'),
          ),
          'DownloadSpeed?': type(IntegerSchema).and(
            type('unknown').describe('Download speed in Mbps.'),
          ),
        }).describe('Describes bandwidth information.'),
        'Provider?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
      }),
    )
    .output(UpdateLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdSitesSiteId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        siteId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteSiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdSitesSiteId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        siteId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Location?': type({
          'Address?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The physical address.'),
          ),
          'Latitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The latitude.')),
          'Longitude?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The longitude.'),
          ),
        }).describe('Describes a location.'),
      }),
    )
    .output(UpdateSiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArn: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        transitGatewayArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      }),
    )
    .output(DeregisterTransitGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        connectPeerId: type('string')
          .and(/^connect-peer-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DisassociateConnectPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArn: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        customerGatewayArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      }),
    )
    .output(DisassociateCustomerGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        deviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        linkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DisassociateLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArn:
    t.procedure
      .input(
        type({
          globalNetworkId: type('string')
            .and(/[\s\S]*/)
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
          transitGatewayConnectPeerArn: type('string')
            .and(/[\s\S]*/)
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        }),
      )
      .output(DisassociateTransitGatewayConnectPeerResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGlobalNetworksGlobalNetworkIdNetworkResourceCount: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'resourceType?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetNetworkResourceCountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdNetworkResourceRelationships: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'coreNetworkId?': type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'registeredGatewayArn?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        'awsRegion?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'accountId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'resourceType?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'resourceArn?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetNetworkResourceRelationshipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdNetworkResources: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'coreNetworkId?': type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'registeredGatewayArn?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        'awsRegion?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'accountId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'resourceType?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'resourceArn?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetNetworkResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdNetworkRoutes: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        RouteTableIdentifier: type({
          'TransitGatewayRouteTableArn?': type(TransitGatewayRouteTableArnSchema).and(
            type('unknown').describe('The ARN of the transit gateway route table.'),
          ),
          'CoreNetworkSegmentEdge?': type(CoreNetworkSegmentEdgeIdentifierSchema).and(
            type('unknown').describe('The segment edge in a core network.'),
          ),
        }).describe('Describes a route table.'),
        'ExactCidrMatches?': type(ConstrainedStringSchema).array().describe('An exact CIDR block.'),
        'LongestPrefixMatches?': type(ConstrainedStringSchema)
          .array()
          .describe('The most specific route that matches the traffic (longest prefix match).'),
        'SubnetOfMatches?': type(ConstrainedStringSchema)
          .array()
          .describe('The routes with a subnet that match the specified CIDR filter.'),
        'SupernetOfMatches?': type(ConstrainedStringSchema)
          .array()
          .describe(
            'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
          ),
        'PrefixListIds?': type(ConstrainedStringSchema)
          .array()
          .describe('The IDs of the prefix lists.'),
        'States?': type(RouteStateSchema).array().describe('The route states.'),
        'Types?': type(RouteTypeSchema).array().describe('The route types.'),
        'DestinationFilters?': type({ '[string]': FilterValuesSchema }).describe(
          'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
        ),
      }),
    )
    .output(GetNetworkRoutesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdNetworkTelemetry: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'coreNetworkId?': type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'registeredGatewayArn?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        'awsRegion?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'accountId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'resourceType?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'resourceArn?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetNetworkTelemetryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisId: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        routeAnalysisId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(GetRouteAnalysisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'transitGatewayArns?': type(TransitGatewayArnSchema).array(),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(GetTransitGatewayRegistrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        TransitGatewayArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The Amazon Resource Name (ARN) of the transit gateway.'),
      }),
    )
    .output(RegisterTransitGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdRouteAnalyses: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        Source: type({
          'TransitGatewayAttachmentArn?': type(TransitGatewayAttachmentArnSchema).and(
            type('unknown').describe('The ARN of the transit gateway attachment.'),
          ),
          'IpAddress?': type(IPAddressSchema).and(type('unknown').describe('The IP address.')),
        }).describe('Describes a source or a destination.'),
        Destination: type({
          'TransitGatewayAttachmentArn?': type(TransitGatewayAttachmentArnSchema).and(
            type('unknown').describe('The ARN of the transit gateway attachment.'),
          ),
          'IpAddress?': type(IPAddressSchema).and(type('unknown').describe('The IP address.')),
        }).describe('Describes a source or a destination.'),
        'IncludeReturnPath?': type('boolean').describe(
          'Indicates whether to analyze the return path. The default is <code>false</code>.',
        ),
        'UseMiddleboxes?': type('boolean').describe(
          'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
        ),
      }),
    )
    .output(StartRouteAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadata: t.procedure
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        resourceArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        Metadata: type({ '[string]': ConstrainedStringSchema }).describe('The resource metadata.'),
      }),
    )
    .output(UpdateNetworkResourceMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
