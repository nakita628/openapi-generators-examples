import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSchema,
  ConstrainedStringSchema,
  SubnetArnSchema,
  IntegerSchema,
  GlobalNetworkIdSchema,
  ConnectPeerIdSchema,
  ConnectionIdSchema,
  CustomerGatewayArnSchema,
  DeviceIdSchema,
  LinkIdSchema,
  TransitGatewayRouteTableArnSchema,
  CoreNetworkSegmentEdgeIdentifierSchema,
  RouteStateSchema,
  RouteTypeSchema,
  FilterValuesSchema,
  SiteIdSchema,
  TransitGatewayConnectPeerArnSchema,
  TransitGatewayArnSchema,
  TransitGatewayAttachmentArnSchema,
  IPAddressSchema,
} from '../components'

export const globalNetworksHandler = new Hono()
  .get(
    '/global-networks/:globalNetworkId/connect-peer-associations',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        connectPeerIds: Type.Optional(Type.Array(ConnectPeerIdSchema)),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/connect-peer-associations',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ConnectPeerId: Type.String({
          pattern: '^connect-peer-([0-9a-f]{8,17})$',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of the Connect peer.',
        }),
        DeviceId: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of the device.',
        }),
        LinkId: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the link.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/customer-gateway-associations',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        customerGatewayArns: Type.Optional(Type.Array(CustomerGatewayArnSchema)),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/customer-gateway-associations',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        CustomerGatewayArn: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 500,
          description: 'The Amazon Resource Name (ARN) of the customer gateway.',
        }),
        DeviceId: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of the device.',
        }),
        LinkId: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the link.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/link-associations',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        deviceId: Type.Optional(Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
        linkId: Type.Optional(Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/link-associations',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DeviceId: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of the device.',
        }),
        LinkId: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of the link.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        transitGatewayConnectPeerArns: Type.Optional(
          Type.Array(TransitGatewayConnectPeerArnSchema),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        TransitGatewayConnectPeerArn: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 500,
          description: 'The Amazon Resource Name (ARN) of the Connect peer.',
        }),
        DeviceId: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of the device.',
        }),
        LinkId: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the link.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/connections',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        connectionIds: Type.Optional(Type.Array(ConnectionIdSchema)),
        deviceId: Type.Optional(Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/connections',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DeviceId: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of the first device in the connection.',
        }),
        ConnectedDeviceId: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of the second device in the connection.',
        }),
        LinkId: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the link for the first device.',
          }),
        ),
        ConnectedLinkId: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the link for the second device.',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
          }),
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'The tags to apply to the resource during creation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/devices',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        deviceIds: Type.Optional(Type.Array(DeviceIdSchema)),
        siteId: Type.Optional(Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/devices',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        AWSLocation: Type.Optional(
          Type.Object(
            {
              Zone: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({
                    description:
                      'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
                  }),
                ]),
              ),
              SubnetArn: Type.Optional(
                Type.Intersect([
                  SubnetArnSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies a location in Amazon Web Services.' },
          ),
        ),
        Description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          }),
        ),
        Type: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description: 'The type of the device.',
          }),
        ),
        Vendor: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          }),
        ),
        Model: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          }),
        ),
        SerialNumber: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          }),
        ),
        Location: Type.Optional(
          Type.Object(
            {
              Address: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({ description: 'The physical address.' }),
                ]),
              ),
              Latitude: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({ description: 'The latitude.' }),
                ]),
              ),
              Longitude: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({ description: 'The longitude.' }),
                ]),
              ),
            },
            { description: 'Describes a location.' },
          ),
        ),
        SiteId: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the site.',
          }),
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'The tags to apply to the resource during creation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks',
    tbValidator(
      'query',
      Type.Object({
        globalNetworkIds: Type.Optional(Type.Array(GlobalNetworkIdSchema)),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          }),
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'The tags to apply to the resource during creation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/links',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        linkIds: Type.Optional(Type.Array(LinkIdSchema)),
        siteId: Type.Optional(Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
        type: Type.Optional(Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 })),
        provider: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/links',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          }),
        ),
        Type: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
          }),
        ),
        Bandwidth: Type.Object(
          {
            UploadSpeed: Type.Optional(
              Type.Intersect([IntegerSchema, Type.Any({ description: 'Upload speed in Mbps.' })]),
            ),
            DownloadSpeed: Type.Optional(
              Type.Intersect([IntegerSchema, Type.Any({ description: 'Download speed in Mbps.' })]),
            ),
          },
          { description: 'Describes bandwidth information.' },
        ),
        Provider: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
          }),
        ),
        SiteId: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 50,
          description: 'The ID of the site.',
        }),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'The tags to apply to the resource during creation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/sites',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        siteIds: Type.Optional(Type.Array(SiteIdSchema)),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/sites',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          }),
        ),
        Location: Type.Optional(
          Type.Object(
            {
              Address: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({ description: 'The physical address.' }),
                ]),
              ),
              Latitude: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({ description: 'The latitude.' }),
                ]),
              ),
              Longitude: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({ description: 'The longitude.' }),
                ]),
              ),
            },
            { description: 'Describes a location.' },
          ),
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'The tags to apply to the resource during creation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/connections/:connectionId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        connectionId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/connections/:connectionId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        connectionId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        LinkId: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the link for the first device in the connection.',
          }),
        ),
        ConnectedLinkId: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the link for the second device in the connection.',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/devices/:deviceId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        deviceId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/devices/:deviceId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        deviceId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        AWSLocation: Type.Optional(
          Type.Object(
            {
              Zone: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({
                    description:
                      'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
                  }),
                ]),
              ),
              SubnetArn: Type.Optional(
                Type.Intersect([
                  SubnetArnSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
                  }),
                ]),
              ),
            },
            { description: 'Specifies a location in Amazon Web Services.' },
          ),
        ),
        Description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          }),
        ),
        Type: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description: 'The type of the device.',
          }),
        ),
        Vendor: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          }),
        ),
        Model: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          }),
        ),
        SerialNumber: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          }),
        ),
        Location: Type.Optional(
          Type.Object(
            {
              Address: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({ description: 'The physical address.' }),
                ]),
              ),
              Latitude: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({ description: 'The latitude.' }),
                ]),
              ),
              Longitude: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({ description: 'The longitude.' }),
                ]),
              ),
            },
            { description: 'Describes a location.' },
          ),
        ),
        SiteId: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the site.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/links/:linkId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        linkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/links/:linkId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        linkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          }),
        ),
        Type: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          }),
        ),
        Bandwidth: Type.Optional(
          Type.Object(
            {
              UploadSpeed: Type.Optional(
                Type.Intersect([IntegerSchema, Type.Any({ description: 'Upload speed in Mbps.' })]),
              ),
              DownloadSpeed: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'Download speed in Mbps.' }),
                ]),
              ),
            },
            { description: 'Describes bandwidth information.' },
          ),
        ),
        Provider: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/sites/:siteId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        siteId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/sites/:siteId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        siteId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 256,
            description:
              '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          }),
        ),
        Location: Type.Optional(
          Type.Object(
            {
              Address: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({ description: 'The physical address.' }),
                ]),
              ),
              Latitude: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({ description: 'The latitude.' }),
                ]),
              ),
              Longitude: Type.Optional(
                Type.Intersect([
                  ConstrainedStringSchema,
                  Type.Any({ description: 'The longitude.' }),
                ]),
              ),
            },
            { description: 'Describes a location.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/transit-gateway-registrations/:transitGatewayArn',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        transitGatewayArn: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/connect-peer-associations/:connectPeerId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        connectPeerId: Type.String({
          pattern: '^connect-peer-([0-9a-f]{8,17})$',
          minLength: 0,
          maxLength: 50,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/customer-gateway-associations/:customerGatewayArn',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        customerGatewayArn: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/link-associations#deviceId&linkId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        deviceId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        linkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations/:transitGatewayConnectPeerArn',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        transitGatewayConnectPeerArn: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 500,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-resource-count',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        resourceType: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-resource-relationships',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        coreNetworkId: Type.Optional(
          Type.String({ pattern: '^core-network-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
        ),
        registeredGatewayArn: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
        ),
        awsRegion: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 63 }),
        ),
        accountId: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 12, maxLength: 12 }),
        ),
        resourceType: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
        ),
        resourceArn: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-resources',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        coreNetworkId: Type.Optional(
          Type.String({ pattern: '^core-network-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
        ),
        registeredGatewayArn: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
        ),
        awsRegion: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 63 }),
        ),
        accountId: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 12, maxLength: 12 }),
        ),
        resourceType: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
        ),
        resourceArn: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/network-routes',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        RouteTableIdentifier: Type.Object(
          {
            TransitGatewayRouteTableArn: Type.Optional(
              Type.Intersect([
                TransitGatewayRouteTableArnSchema,
                Type.Any({ description: 'The ARN of the transit gateway route table.' }),
              ]),
            ),
            CoreNetworkSegmentEdge: Type.Optional(
              Type.Intersect([
                CoreNetworkSegmentEdgeIdentifierSchema,
                Type.Any({ description: 'The segment edge in a core network.' }),
              ]),
            ),
          },
          { description: 'Describes a route table.' },
        ),
        ExactCidrMatches: Type.Optional(
          Type.Array(ConstrainedStringSchema, { description: 'An exact CIDR block.' }),
        ),
        LongestPrefixMatches: Type.Optional(
          Type.Array(ConstrainedStringSchema, {
            description: 'The most specific route that matches the traffic (longest prefix match).',
          }),
        ),
        SubnetOfMatches: Type.Optional(
          Type.Array(ConstrainedStringSchema, {
            description: 'The routes with a subnet that match the specified CIDR filter.',
          }),
        ),
        SupernetOfMatches: Type.Optional(
          Type.Array(ConstrainedStringSchema, {
            description:
              'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
          }),
        ),
        PrefixListIds: Type.Optional(
          Type.Array(ConstrainedStringSchema, { description: 'The IDs of the prefix lists.' }),
        ),
        States: Type.Optional(Type.Array(RouteStateSchema, { description: 'The route states.' })),
        Types: Type.Optional(Type.Array(RouteTypeSchema, { description: 'The route types.' })),
        DestinationFilters: Type.Optional(
          Type.Record(Type.String(), FilterValuesSchema, {
            description:
              'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-telemetry',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        coreNetworkId: Type.Optional(
          Type.String({ pattern: '^core-network-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
        ),
        registeredGatewayArn: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
        ),
        awsRegion: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 63 }),
        ),
        accountId: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 12, maxLength: 12 }),
        ),
        resourceType: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
        ),
        resourceArn: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/route-analyses/:routeAnalysisId',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        routeAnalysisId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/transit-gateway-registrations',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        transitGatewayArns: Type.Optional(Type.Array(TransitGatewayArnSchema)),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/transit-gateway-registrations',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        TransitGatewayArn: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 0,
          maxLength: 500,
          description: 'The Amazon Resource Name (ARN) of the transit gateway.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/route-analyses',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Source: Type.Object(
          {
            TransitGatewayAttachmentArn: Type.Optional(
              Type.Intersect([
                TransitGatewayAttachmentArnSchema,
                Type.Any({ description: 'The ARN of the transit gateway attachment.' }),
              ]),
            ),
            IpAddress: Type.Optional(
              Type.Intersect([IPAddressSchema, Type.Any({ description: 'The IP address.' })]),
            ),
          },
          { description: 'Describes a source or a destination.' },
        ),
        Destination: Type.Object(
          {
            TransitGatewayAttachmentArn: Type.Optional(
              Type.Intersect([
                TransitGatewayAttachmentArnSchema,
                Type.Any({ description: 'The ARN of the transit gateway attachment.' }),
              ]),
            ),
            IpAddress: Type.Optional(
              Type.Intersect([IPAddressSchema, Type.Any({ description: 'The IP address.' })]),
            ),
          },
          { description: 'Describes a source or a destination.' },
        ),
        IncludeReturnPath: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether to analyze the return path. The default is <code>false</code>.',
          }),
        ),
        UseMiddleboxes: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/network-resources/:resourceArn/metadata',
    tbValidator(
      'param',
      Type.Object({
        globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        resourceArn: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Metadata: Type.Record(Type.String(), ConstrainedStringSchema, {
          description: 'The resource metadata.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
