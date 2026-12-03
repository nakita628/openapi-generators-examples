import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          connectPeerIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConnectPeerIdSchema),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/connect-peer-associations',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ConnectPeerId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^connect-peer-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          v.description('The ID of the Connect peer.'),
        ),
        DeviceId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the device.'),
        ),
        LinkId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/customer-gateway-associations',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          customerGatewayArns: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CustomerGatewayArnSchema),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/customer-gateway-associations',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        CustomerGatewayArn: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('The Amazon Resource Name (ARN) of the customer gateway.'),
        ),
        DeviceId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the device.'),
        ),
        LinkId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/link-associations',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          deviceId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          linkId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/link-associations',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DeviceId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the device.'),
        ),
        LinkId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the link.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          transitGatewayConnectPeerArns: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TransitGatewayConnectPeerArnSchema),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        TransitGatewayConnectPeerArn: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('The Amazon Resource Name (ARN) of the Connect peer.'),
        ),
        DeviceId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the device.'),
        ),
        LinkId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/connections',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          connectionIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConnectionIdSchema),
          ),
          deviceId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/connections',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DeviceId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the first device in the connection.'),
        ),
        ConnectedDeviceId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the second device in the connection.'),
        ),
        LinkId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link for the first device.'),
          ),
        ),
        ConnectedLinkId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link for the second device.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('The tags to apply to the resource during creation.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/devices',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          deviceIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(DeviceIdSchema),
          ),
          siteId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/devices',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          AWSLocation: v.pipe(
            v.partial(
              v.object({
                Zone: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
                    ),
                  ),
                ]),
                SubnetArn: v.intersect([
                  SubnetArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Specifies a location in Amazon Web Services.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
          Type: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('The type of the device.'),
          ),
          Vendor: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
          Model: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
          SerialNumber: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
          Location: v.pipe(
            v.partial(
              v.object({
                Address: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(v.any(), v.description('The physical address.')),
                ]),
                Latitude: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(v.any(), v.description('The latitude.')),
                ]),
                Longitude: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(v.any(), v.description('The longitude.')),
                ]),
              }),
            ),
            v.description('Describes a location.'),
          ),
          SiteId: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the site.'),
          ),
          Tags: v.pipe(
            v.array(TagSchema),
            v.description('The tags to apply to the resource during creation.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks',
    sValidator(
      'query',
      v.partial(
        v.object({
          globalNetworkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(GlobalNetworkIdSchema),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
          Tags: v.pipe(
            v.array(TagSchema),
            v.description('The tags to apply to the resource during creation.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/links',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          linkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(LinkIdSchema),
          ),
          siteId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          type: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
          provider: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(256),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/links',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        ),
        Type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
            ),
          ),
        ),
        Bandwidth: v.pipe(
          v.partial(
            v.object({
              UploadSpeed: v.intersect([
                IntegerSchema,
                v.pipe(v.any(), v.description('Upload speed in Mbps.')),
              ]),
              DownloadSpeed: v.intersect([
                IntegerSchema,
                v.pipe(v.any(), v.description('Download speed in Mbps.')),
              ]),
            }),
          ),
          v.description('Describes bandwidth information.'),
        ),
        Provider: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
            ),
          ),
        ),
        SiteId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the site.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('The tags to apply to the resource during creation.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/sites',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          siteIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SiteIdSchema),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/sites',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
          Location: v.pipe(
            v.partial(
              v.object({
                Address: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(v.any(), v.description('The physical address.')),
                ]),
                Latitude: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(v.any(), v.description('The latitude.')),
                ]),
                Longitude: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(v.any(), v.description('The longitude.')),
                ]),
              }),
            ),
            v.description('Describes a location.'),
          ),
          Tags: v.pipe(
            v.array(TagSchema),
            v.description('The tags to apply to the resource during creation.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/connections/:connectionId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        connectionId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/connections/:connectionId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        connectionId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          LinkId: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link for the first device in the connection.'),
          ),
          ConnectedLinkId: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link for the second device in the connection.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/devices/:deviceId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        deviceId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/devices/:deviceId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        deviceId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          AWSLocation: v.pipe(
            v.partial(
              v.object({
                Zone: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
                    ),
                  ),
                ]),
                SubnetArn: v.intersect([
                  SubnetArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Specifies a location in Amazon Web Services.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
          Type: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('The type of the device.'),
          ),
          Vendor: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
          Model: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
          SerialNumber: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
          Location: v.pipe(
            v.partial(
              v.object({
                Address: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(v.any(), v.description('The physical address.')),
                ]),
                Latitude: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(v.any(), v.description('The latitude.')),
                ]),
                Longitude: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(v.any(), v.description('The longitude.')),
                ]),
              }),
            ),
            v.description('Describes a location.'),
          ),
          SiteId: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the site.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/links/:linkId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        linkId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/links/:linkId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        linkId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
          Type: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
          Bandwidth: v.pipe(
            v.partial(
              v.object({
                UploadSpeed: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Upload speed in Mbps.')),
                ]),
                DownloadSpeed: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Download speed in Mbps.')),
                ]),
              }),
            ),
            v.description('Describes bandwidth information.'),
          ),
          Provider: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/sites/:siteId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        siteId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/sites/:siteId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        siteId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
          Location: v.pipe(
            v.partial(
              v.object({
                Address: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(v.any(), v.description('The physical address.')),
                ]),
                Latitude: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(v.any(), v.description('The latitude.')),
                ]),
                Longitude: v.intersect([
                  ConstrainedStringSchema,
                  v.pipe(v.any(), v.description('The longitude.')),
                ]),
              }),
            ),
            v.description('Describes a location.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/transit-gateway-registrations/:transitGatewayArn',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        transitGatewayArn: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(500),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/connect-peer-associations/:connectPeerId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        connectPeerId: v.pipe(
          v.string(),
          v.regex(/^connect-peer-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/customer-gateway-associations/:customerGatewayArn',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        customerGatewayArn: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(500),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/link-associations#deviceId&linkId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        deviceId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
        linkId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations/:transitGatewayConnectPeerArn',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        transitGatewayConnectPeerArn: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(500),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-resource-count',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          resourceType: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(256),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-resource-relationships',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          coreNetworkId: v.pipe(
            v.string(),
            v.regex(/^core-network-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          registeredGatewayArn: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(1500),
          ),
          awsRegion: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          accountId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.codePoints(12)),
          resourceType: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(256),
          ),
          resourceArn: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(1500),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-resources',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          coreNetworkId: v.pipe(
            v.string(),
            v.regex(/^core-network-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          registeredGatewayArn: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(1500),
          ),
          awsRegion: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          accountId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.codePoints(12)),
          resourceType: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(256),
          ),
          resourceArn: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(1500),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/network-routes',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        RouteTableIdentifier: v.pipe(
          v.partial(
            v.object({
              TransitGatewayRouteTableArn: v.intersect([
                TransitGatewayRouteTableArnSchema,
                v.pipe(v.any(), v.description('The ARN of the transit gateway route table.')),
              ]),
              CoreNetworkSegmentEdge: v.intersect([
                CoreNetworkSegmentEdgeIdentifierSchema,
                v.pipe(v.any(), v.description('The segment edge in a core network.')),
              ]),
            }),
          ),
          v.description('Describes a route table.'),
        ),
        ExactCidrMatches: v.optional(
          v.pipe(v.array(ConstrainedStringSchema), v.description('An exact CIDR block.')),
        ),
        LongestPrefixMatches: v.optional(
          v.pipe(
            v.array(ConstrainedStringSchema),
            v.description(
              'The most specific route that matches the traffic (longest prefix match).',
            ),
          ),
        ),
        SubnetOfMatches: v.optional(
          v.pipe(
            v.array(ConstrainedStringSchema),
            v.description('The routes with a subnet that match the specified CIDR filter.'),
          ),
        ),
        SupernetOfMatches: v.optional(
          v.pipe(
            v.array(ConstrainedStringSchema),
            v.description(
              'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
            ),
          ),
        ),
        PrefixListIds: v.optional(
          v.pipe(v.array(ConstrainedStringSchema), v.description('The IDs of the prefix lists.')),
        ),
        States: v.optional(v.pipe(v.array(RouteStateSchema), v.description('The route states.'))),
        Types: v.optional(v.pipe(v.array(RouteTypeSchema), v.description('The route types.'))),
        DestinationFilters: v.optional(
          v.pipe(
            v.record(v.string(), FilterValuesSchema),
            v.description(
              'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-telemetry',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          coreNetworkId: v.pipe(
            v.string(),
            v.regex(/^core-network-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          registeredGatewayArn: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(1500),
          ),
          awsRegion: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          accountId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.codePoints(12)),
          resourceType: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(256),
          ),
          resourceArn: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(1500),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/route-analyses/:routeAnalysisId',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        routeAnalysisId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(256),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/transit-gateway-registrations',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          transitGatewayArns: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TransitGatewayArnSchema),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/transit-gateway-registrations',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        TransitGatewayArn: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('The Amazon Resource Name (ARN) of the transit gateway.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/route-analyses',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Source: v.pipe(
          v.partial(
            v.object({
              TransitGatewayAttachmentArn: v.intersect([
                TransitGatewayAttachmentArnSchema,
                v.pipe(v.any(), v.description('The ARN of the transit gateway attachment.')),
              ]),
              IpAddress: v.intersect([
                IPAddressSchema,
                v.pipe(v.any(), v.description('The IP address.')),
              ]),
            }),
          ),
          v.description('Describes a source or a destination.'),
        ),
        Destination: v.pipe(
          v.partial(
            v.object({
              TransitGatewayAttachmentArn: v.intersect([
                TransitGatewayAttachmentArnSchema,
                v.pipe(v.any(), v.description('The ARN of the transit gateway attachment.')),
              ]),
              IpAddress: v.intersect([
                IPAddressSchema,
                v.pipe(v.any(), v.description('The IP address.')),
              ]),
            }),
          ),
          v.description('Describes a source or a destination.'),
        ),
        IncludeReturnPath: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether to analyze the return path. The default is <code>false</code>.',
            ),
          ),
        ),
        UseMiddleboxes: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/network-resources/:resourceArn/metadata',
    sValidator(
      'param',
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        resourceArn: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(1500),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Metadata: v.pipe(
          v.record(v.string(), ConstrainedStringSchema),
          v.description('The resource metadata.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
