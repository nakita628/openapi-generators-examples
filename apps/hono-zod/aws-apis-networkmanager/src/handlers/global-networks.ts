import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        connectPeerIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConnectPeerIdSchema),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/connect-peer-associations',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ConnectPeerId: z
          .string()
          .regex(/^connect-peer-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the Connect peer.' }),
        DeviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the device.' }),
        LinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/customer-gateway-associations',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        customerGatewayArns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CustomerGatewayArnSchema),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/customer-gateway-associations',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        CustomerGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500)
          .meta({ description: 'The Amazon Resource Name (ARN) of the customer gateway.' }),
        DeviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the device.' }),
        LinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/link-associations',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        deviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .exactOptional(),
        linkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/link-associations',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DeviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the device.' }),
        LinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transitGatewayConnectPeerArns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TransitGatewayConnectPeerArnSchema),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        TransitGatewayConnectPeerArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500)
          .meta({ description: 'The Amazon Resource Name (ARN) of the Connect peer.' }),
        DeviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the device.' }),
        LinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/connections',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        connectionIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConnectionIdSchema),
          )
          .exactOptional(),
        deviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/connections',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DeviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the first device in the connection.' }),
        ConnectedDeviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the second device in the connection.' }),
        LinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link for the first device.' })
          .exactOptional(),
        ConnectedLinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link for the second device.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags to apply to the resource during creation.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/devices',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        deviceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DeviceIdSchema),
          )
          .exactOptional(),
        siteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/devices',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        AWSLocation: z
          .object({
            Zone: z
              .intersection(
                ConstrainedStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
                  }),
              )
              .exactOptional(),
            SubnetArn: z
              .intersection(
                SubnetArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies a location in Amazon Web Services.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Type: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The type of the device.' })
          .exactOptional(),
        Vendor: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        Model: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        SerialNumber: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        Location: z
          .object({
            Address: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The physical address.' }),
              )
              .exactOptional(),
            Latitude: z
              .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
              .exactOptional(),
            Longitude: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The longitude.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a location.' })
          .exactOptional(),
        SiteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the site.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags to apply to the resource during creation.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks',
    sValidator(
      'query',
      z.object({
        globalNetworkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(GlobalNetworkIdSchema),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags to apply to the resource during creation.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/links',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        linkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LinkIdSchema),
          )
          .exactOptional(),
        siteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .exactOptional(),
        type: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .exactOptional(),
        provider: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/links',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Type: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
          })
          .exactOptional(),
        Bandwidth: z
          .object({
            UploadSpeed: z
              .intersection(IntegerSchema, z.any().meta({ description: 'Upload speed in Mbps.' }))
              .exactOptional(),
            DownloadSpeed: z
              .intersection(IntegerSchema, z.any().meta({ description: 'Download speed in Mbps.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes bandwidth information.' }),
        Provider: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
          })
          .exactOptional(),
        SiteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the site.' }),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags to apply to the resource during creation.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/sites',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        siteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SiteIdSchema),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/sites',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Location: z
          .object({
            Address: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The physical address.' }),
              )
              .exactOptional(),
            Latitude: z
              .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
              .exactOptional(),
            Longitude: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The longitude.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a location.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags to apply to the resource during creation.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/connections/:connectionId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        connectionId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/connections/:connectionId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        connectionId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        LinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link for the first device in the connection.' })
          .exactOptional(),
        ConnectedLinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link for the second device in the connection.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/devices/:deviceId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        deviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/devices/:deviceId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        deviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        AWSLocation: z
          .object({
            Zone: z
              .intersection(
                ConstrainedStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
                  }),
              )
              .exactOptional(),
            SubnetArn: z
              .intersection(
                SubnetArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies a location in Amazon Web Services.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Type: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The type of the device.' })
          .exactOptional(),
        Vendor: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        Model: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        SerialNumber: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        Location: z
          .object({
            Address: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The physical address.' }),
              )
              .exactOptional(),
            Latitude: z
              .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
              .exactOptional(),
            Longitude: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The longitude.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a location.' })
          .exactOptional(),
        SiteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the site.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/links/:linkId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        linkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/links/:linkId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        linkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Type: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        Bandwidth: z
          .object({
            UploadSpeed: z
              .intersection(IntegerSchema, z.any().meta({ description: 'Upload speed in Mbps.' }))
              .exactOptional(),
            DownloadSpeed: z
              .intersection(IntegerSchema, z.any().meta({ description: 'Download speed in Mbps.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes bandwidth information.' })
          .exactOptional(),
        Provider: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/sites/:siteId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        siteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/sites/:siteId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        siteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Location: z
          .object({
            Address: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The physical address.' }),
              )
              .exactOptional(),
            Latitude: z
              .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
              .exactOptional(),
            Longitude: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The longitude.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a location.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/transit-gateway-registrations/:transitGatewayArn',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        transitGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/connect-peer-associations/:connectPeerId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        connectPeerId: z
          .string()
          .regex(/^connect-peer-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/customer-gateway-associations/:customerGatewayArn',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        customerGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/link-associations#deviceId&linkId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        deviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        linkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations/:transitGatewayConnectPeerArn',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        transitGatewayConnectPeerArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-resource-count',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        resourceType: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-resource-relationships',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        registeredGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500)
          .exactOptional(),
        awsRegion: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(63)
          .exactOptional(),
        accountId: z
          .string()
          .regex(/[\s\S]*/)
          .length(12)
          .exactOptional(),
        resourceType: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .exactOptional(),
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-resources',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        registeredGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500)
          .exactOptional(),
        awsRegion: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(63)
          .exactOptional(),
        accountId: z
          .string()
          .regex(/[\s\S]*/)
          .length(12)
          .exactOptional(),
        resourceType: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .exactOptional(),
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/network-routes',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        RouteTableIdentifier: z
          .object({
            TransitGatewayRouteTableArn: z
              .intersection(
                TransitGatewayRouteTableArnSchema,
                z.any().meta({ description: 'The ARN of the transit gateway route table.' }),
              )
              .exactOptional(),
            CoreNetworkSegmentEdge: z
              .intersection(
                CoreNetworkSegmentEdgeIdentifierSchema,
                z.any().meta({ description: 'The segment edge in a core network.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a route table.' }),
        ExactCidrMatches: z
          .array(ConstrainedStringSchema)
          .meta({ description: 'An exact CIDR block.' })
          .exactOptional(),
        LongestPrefixMatches: z
          .array(ConstrainedStringSchema)
          .meta({
            description: 'The most specific route that matches the traffic (longest prefix match).',
          })
          .exactOptional(),
        SubnetOfMatches: z
          .array(ConstrainedStringSchema)
          .meta({ description: 'The routes with a subnet that match the specified CIDR filter.' })
          .exactOptional(),
        SupernetOfMatches: z
          .array(ConstrainedStringSchema)
          .meta({
            description:
              'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
          })
          .exactOptional(),
        PrefixListIds: z
          .array(ConstrainedStringSchema)
          .meta({ description: 'The IDs of the prefix lists.' })
          .exactOptional(),
        States: z
          .array(RouteStateSchema)
          .meta({ description: 'The route states.' })
          .exactOptional(),
        Types: z.array(RouteTypeSchema).meta({ description: 'The route types.' }).exactOptional(),
        DestinationFilters: z
          .record(z.string(), FilterValuesSchema)
          .meta({
            description:
              'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-telemetry',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        registeredGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500)
          .exactOptional(),
        awsRegion: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(63)
          .exactOptional(),
        accountId: z
          .string()
          .regex(/[\s\S]*/)
          .length(12)
          .exactOptional(),
        resourceType: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .exactOptional(),
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/route-analyses/:routeAnalysisId',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        routeAnalysisId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/transit-gateway-registrations',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transitGatewayArns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TransitGatewayArnSchema),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/transit-gateway-registrations',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        TransitGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500)
          .meta({ description: 'The Amazon Resource Name (ARN) of the transit gateway.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/route-analyses',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Source: z
          .object({
            TransitGatewayAttachmentArn: z
              .intersection(
                TransitGatewayAttachmentArnSchema,
                z.any().meta({ description: 'The ARN of the transit gateway attachment.' }),
              )
              .exactOptional(),
            IpAddress: z
              .intersection(IPAddressSchema, z.any().meta({ description: 'The IP address.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes a source or a destination.' }),
        Destination: z
          .object({
            TransitGatewayAttachmentArn: z
              .intersection(
                TransitGatewayAttachmentArnSchema,
                z.any().meta({ description: 'The ARN of the transit gateway attachment.' }),
              )
              .exactOptional(),
            IpAddress: z
              .intersection(IPAddressSchema, z.any().meta({ description: 'The IP address.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes a source or a destination.' }),
        IncludeReturnPath: z
          .boolean()
          .meta({
            description:
              'Indicates whether to analyze the return path. The default is <code>false</code>.',
          })
          .exactOptional(),
        UseMiddleboxes: z
          .boolean()
          .meta({
            description:
              'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/network-resources/:resourceArn/metadata',
    sValidator(
      'param',
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Metadata: z
          .record(z.string(), ConstrainedStringSchema)
          .meta({ description: 'The resource metadata.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
