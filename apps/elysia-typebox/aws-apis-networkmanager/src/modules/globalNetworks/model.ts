import { t, type UnwrapSchema } from 'elysia'
import {
  ConstrainedStringSchema,
  CoreNetworkSegmentEdgeIdentifierSchema,
  FilterValuesSchema,
  IPAddressSchema,
  IntegerSchema,
  RouteStateSchema,
  RouteTypeSchema,
  SubnetArnSchema,
  TagSchema,
  TransitGatewayAttachmentArnSchema,
  TransitGatewayRouteTableArnSchema,
} from '../../components/schemas'

export const GlobalNetworksModel = {
  GetConnectPeerAssociationsParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetConnectPeerAssociationsQuery: t.Object({
    connectPeerIds: t.Optional(
      t.Array(
        t.String({ pattern: '^connect-peer-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
      ),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetConnectPeerAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateConnectPeerParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  AssociateConnectPeerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateConnectPeerBody: t.Object({
    ConnectPeerId: t.String({
      pattern: '^connect-peer-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the Connect peer.',
    }),
    DeviceId: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the device.',
    }),
    LinkId: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 50,
        description: 'The ID of the link.',
      }),
    ),
  }),
  GetCustomerGatewayAssociationsParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetCustomerGatewayAssociationsQuery: t.Object({
    customerGatewayArns: t.Optional(
      t.Array(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 })),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetCustomerGatewayAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateCustomerGatewayParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  AssociateCustomerGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateCustomerGatewayBody: t.Object({
    CustomerGatewayArn: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 500,
      description: 'The Amazon Resource Name (ARN) of the customer gateway.',
    }),
    DeviceId: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the device.',
    }),
    LinkId: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 50,
        description: 'The ID of the link.',
      }),
    ),
  }),
  GetLinkAssociationsParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetLinkAssociationsQuery: t.Object({
    deviceId: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
    linkId: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetLinkAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateLinkParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  AssociateLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateLinkBody: t.Object({
    DeviceId: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the device.',
    }),
    LinkId: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the link.',
    }),
  }),
  GetTransitGatewayConnectPeerAssociationsParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetTransitGatewayConnectPeerAssociationsQuery: t.Object({
    transitGatewayConnectPeerArns: t.Optional(
      t.Array(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 })),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetTransitGatewayConnectPeerAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateTransitGatewayConnectPeerParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  AssociateTransitGatewayConnectPeerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateTransitGatewayConnectPeerBody: t.Object({
    TransitGatewayConnectPeerArn: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 500,
      description: 'The Amazon Resource Name (ARN) of the Connect peer.',
    }),
    DeviceId: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the device.',
    }),
    LinkId: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 50,
        description: 'The ID of the link.',
      }),
    ),
  }),
  GetConnectionsParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetConnectionsQuery: t.Object({
    connectionIds: t.Optional(
      t.Array(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
    ),
    deviceId: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetConnectionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConnectionParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  CreateConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConnectionBody: t.Object({
    DeviceId: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the first device in the connection.',
    }),
    ConnectedDeviceId: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the second device in the connection.',
    }),
    LinkId: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 50,
        description: 'The ID of the link for the first device.',
      }),
    ),
    ConnectedLinkId: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 50,
        description: 'The ID of the link for the second device.',
      }),
    ),
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, { description: 'The tags to apply to the resource during creation.' }),
    ),
  }),
  GetDevicesParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetDevicesQuery: t.Object({
    deviceIds: t.Optional(t.Array(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }))),
    siteId: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetDevicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeviceParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  CreateDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeviceBody: t.Object({
    AWSLocation: t.Optional(
      t.Object(
        {
          Zone: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
          SubnetArn: t.Optional(t.Intersect([SubnetArnSchema, t.Unknown()])),
        },
        { description: 'Specifies a location in Amazon Web Services.' },
      ),
    ),
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      }),
    ),
    Type: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description: 'The type of the device.',
      }),
    ),
    Vendor: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      }),
    ),
    Model: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      }),
    ),
    SerialNumber: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      }),
    ),
    Location: t.Optional(
      t.Object(
        {
          Address: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
          Latitude: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
          Longitude: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
        },
        { description: 'Describes a location.' },
      ),
    ),
    SiteId: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 50,
        description: 'The ID of the site.',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, { description: 'The tags to apply to the resource during creation.' }),
    ),
  }),
  DescribeGlobalNetworksQuery: t.Object({
    globalNetworkIds: t.Optional(
      t.Array(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeGlobalNetworksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateGlobalNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateGlobalNetworkBody: t.Object({
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, { description: 'The tags to apply to the resource during creation.' }),
    ),
  }),
  GetLinksParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetLinksQuery: t.Object({
    linkIds: t.Optional(t.Array(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }))),
    siteId: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
    type: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 })),
    provider: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetLinksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLinkParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  CreateLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLinkBody: t.Object({
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      }),
    ),
    Type: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
      }),
    ),
    Bandwidth: t.Object(
      {
        UploadSpeed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        DownloadSpeed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
      },
      { description: 'Describes bandwidth information.' },
    ),
    Provider: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
      }),
    ),
    SiteId: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the site.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, { description: 'The tags to apply to the resource during creation.' }),
    ),
  }),
  GetSitesParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetSitesQuery: t.Object({
    siteIds: t.Optional(t.Array(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }))),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetSitesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSiteParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  CreateSiteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSiteBody: t.Object({
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      }),
    ),
    Location: t.Optional(
      t.Object(
        {
          Address: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
          Latitude: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
          Longitude: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
        },
        { description: 'Describes a location.' },
      ),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, { description: 'The tags to apply to the resource during creation.' }),
    ),
  }),
  DeleteConnectionParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    connectionId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  DeleteConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConnectionParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    connectionId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  UpdateConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConnectionBody: t.Object({
    LinkId: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 50,
        description: 'The ID of the link for the first device in the connection.',
      }),
    ),
    ConnectedLinkId: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 50,
        description: 'The ID of the link for the second device in the connection.',
      }),
    ),
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
      }),
    ),
  }),
  DeleteDeviceParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    deviceId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  DeleteDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDeviceParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    deviceId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  UpdateDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDeviceBody: t.Object({
    AWSLocation: t.Optional(
      t.Object(
        {
          Zone: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
          SubnetArn: t.Optional(t.Intersect([SubnetArnSchema, t.Unknown()])),
        },
        { description: 'Specifies a location in Amazon Web Services.' },
      ),
    ),
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      }),
    ),
    Type: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description: 'The type of the device.',
      }),
    ),
    Vendor: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      }),
    ),
    Model: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      }),
    ),
    SerialNumber: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      }),
    ),
    Location: t.Optional(
      t.Object(
        {
          Address: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
          Latitude: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
          Longitude: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
        },
        { description: 'Describes a location.' },
      ),
    ),
    SiteId: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 50,
        description: 'The ID of the site.',
      }),
    ),
  }),
  DeleteGlobalNetworkParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  DeleteGlobalNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGlobalNetworkParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  UpdateGlobalNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGlobalNetworkBody: t.Object({
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      }),
    ),
  }),
  DeleteLinkParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    linkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  DeleteLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLinkParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    linkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  UpdateLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLinkBody: t.Object({
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      }),
    ),
    Type: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      }),
    ),
    Bandwidth: t.Optional(
      t.Object(
        {
          UploadSpeed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          DownloadSpeed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'Describes bandwidth information.' },
      ),
    ),
    Provider: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
      }),
    ),
  }),
  DeleteSiteParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    siteId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  DeleteSiteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSiteParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    siteId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  UpdateSiteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSiteBody: t.Object({
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description:
          '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
      }),
    ),
    Location: t.Optional(
      t.Object(
        {
          Address: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
          Latitude: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
          Longitude: t.Optional(t.Intersect([ConstrainedStringSchema, t.Unknown()])),
        },
        { description: 'Describes a location.' },
      ),
    ),
  }),
  DeregisterTransitGatewayParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    transitGatewayArn: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 }),
  }),
  DeregisterTransitGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateConnectPeerParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    connectPeerId: t.String({
      pattern: '^connect-peer-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  DisassociateConnectPeerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateCustomerGatewayParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    customerGatewayArn: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 }),
  }),
  DisassociateCustomerGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateLinkParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  DisassociateLinkQuery: t.Object({
    deviceId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    linkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  DisassociateLinkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateTransitGatewayConnectPeerParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    transitGatewayConnectPeerArn: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 }),
  }),
  DisassociateTransitGatewayConnectPeerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetNetworkResourceCountsParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetNetworkResourceCountsQuery: t.Object({
    resourceType: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetNetworkResourceCountsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetNetworkResourceRelationshipsParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetNetworkResourceRelationshipsQuery: t.Object({
    coreNetworkId: t.Optional(
      t.String({ pattern: '^core-network-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
    ),
    registeredGatewayArn: t.Optional(
      t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
    ),
    awsRegion: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 63 })),
    accountId: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 12, maxLength: 12 })),
    resourceType: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 })),
    resourceArn: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetNetworkResourceRelationshipsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetNetworkResourcesParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetNetworkResourcesQuery: t.Object({
    coreNetworkId: t.Optional(
      t.String({ pattern: '^core-network-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
    ),
    registeredGatewayArn: t.Optional(
      t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
    ),
    awsRegion: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 63 })),
    accountId: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 12, maxLength: 12 })),
    resourceType: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 })),
    resourceArn: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetNetworkResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetNetworkRoutesParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetNetworkRoutesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetNetworkRoutesBody: t.Object({
    RouteTableIdentifier: t.Object(
      {
        TransitGatewayRouteTableArn: t.Optional(
          t.Intersect([TransitGatewayRouteTableArnSchema, t.Unknown()]),
        ),
        CoreNetworkSegmentEdge: t.Optional(
          t.Intersect([CoreNetworkSegmentEdgeIdentifierSchema, t.Unknown()]),
        ),
      },
      { description: 'Describes a route table.' },
    ),
    ExactCidrMatches: t.Optional(
      t.Array(ConstrainedStringSchema, { description: 'An exact CIDR block.' }),
    ),
    LongestPrefixMatches: t.Optional(
      t.Array(ConstrainedStringSchema, {
        description: 'The most specific route that matches the traffic (longest prefix match).',
      }),
    ),
    SubnetOfMatches: t.Optional(
      t.Array(ConstrainedStringSchema, {
        description: 'The routes with a subnet that match the specified CIDR filter.',
      }),
    ),
    SupernetOfMatches: t.Optional(
      t.Array(ConstrainedStringSchema, {
        description:
          'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
      }),
    ),
    PrefixListIds: t.Optional(
      t.Array(ConstrainedStringSchema, { description: 'The IDs of the prefix lists.' }),
    ),
    States: t.Optional(t.Array(RouteStateSchema, { description: 'The route states.' })),
    Types: t.Optional(t.Array(RouteTypeSchema, { description: 'The route types.' })),
    DestinationFilters: t.Optional(
      t.Record(t.String(), FilterValuesSchema, {
        description:
          'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
      }),
    ),
  }),
  GetNetworkTelemetryParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetNetworkTelemetryQuery: t.Object({
    coreNetworkId: t.Optional(
      t.String({ pattern: '^core-network-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
    ),
    registeredGatewayArn: t.Optional(
      t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
    ),
    awsRegion: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 63 })),
    accountId: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 12, maxLength: 12 })),
    resourceType: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 })),
    resourceArn: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetNetworkTelemetryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetRouteAnalysisParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    routeAnalysisId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
  }),
  GetRouteAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetTransitGatewayRegistrationsParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  GetTransitGatewayRegistrationsQuery: t.Object({
    transitGatewayArns: t.Optional(
      t.Array(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 })),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetTransitGatewayRegistrationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterTransitGatewayParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  RegisterTransitGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterTransitGatewayBody: t.Object({
    TransitGatewayArn: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 500,
      description: 'The Amazon Resource Name (ARN) of the transit gateway.',
    }),
  }),
  StartRouteAnalysisParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
  }),
  StartRouteAnalysisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartRouteAnalysisBody: t.Object({
    Source: t.Object(
      {
        TransitGatewayAttachmentArn: t.Optional(
          t.Intersect([TransitGatewayAttachmentArnSchema, t.Unknown()]),
        ),
        IpAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
      },
      { description: 'Describes a source or a destination.' },
    ),
    Destination: t.Object(
      {
        TransitGatewayAttachmentArn: t.Optional(
          t.Intersect([TransitGatewayAttachmentArnSchema, t.Unknown()]),
        ),
        IpAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
      },
      { description: 'Describes a source or a destination.' },
    ),
    IncludeReturnPath: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to analyze the return path. The default is <code>false</code>.',
      }),
    ),
    UseMiddleboxes: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
      }),
    ),
  }),
  UpdateNetworkResourceMetadataParams: t.Object({
    globalNetworkId: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
    resourceArn: t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
  }),
  UpdateNetworkResourceMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateNetworkResourceMetadataBody: t.Object({
    Metadata: t.Record(t.String(), ConstrainedStringSchema, {
      description: 'The resource metadata.',
    }),
  }),
} as const

export type GlobalNetworksModel = {
  [k in keyof typeof GlobalNetworksModel]: UnwrapSchema<(typeof GlobalNetworksModel)[k]>
}
