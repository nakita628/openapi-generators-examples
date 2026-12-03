import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionReplaceRouteHandler = new Hono()
  .get(
    '/#Action=ReplaceRoute',
    sValidator(
      'query',
      z.object({
        DestinationCidrBlock: z.string().exactOptional(),
        DestinationIpv6CidrBlock: z.string().exactOptional(),
        DestinationPrefixListId: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        VpcEndpointId: z.string().exactOptional(),
        EgressOnlyInternetGatewayId: z.string().exactOptional(),
        GatewayId: z.string().exactOptional(),
        InstanceId: z.string().exactOptional(),
        LocalTarget: z.stringbool().exactOptional(),
        NatGatewayId: z.string().exactOptional(),
        TransitGatewayId: z.string().exactOptional(),
        LocalGatewayId: z.string().exactOptional(),
        CarrierGatewayId: z.string().exactOptional(),
        NetworkInterfaceId: z.string().exactOptional(),
        RouteTableId: z.string(),
        VpcPeeringConnectionId: z.string().exactOptional(),
        CoreNetworkArn: z.string().exactOptional(),
        Action: z.literal('ReplaceRoute'),
        Version: z.literal('2016-11-15'),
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
    '/#Action=ReplaceRoute',
    sValidator(
      'query',
      z.object({ Action: z.literal('ReplaceRoute'), Version: z.literal('2016-11-15') }),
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
