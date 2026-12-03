import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionReplaceRouteHandler = new Hono()
  .get(
    '/#Action=ReplaceRoute',
    describeRoute({
      operationId: 'GET_ReplaceRoute',
      description:
        '<p>Replaces an existing route within a route table in a VPC.</p> <p>You must specify either a destination CIDR block or a prefix list ID. You must also specify exactly one of the resources from the parameter list, or reset the local route to its default target.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'POST_ReplaceRoute',
      description:
        '<p>Replaces an existing route within a route table in a VPC.</p> <p>You must specify either a destination CIDR block or a prefix list ID. You must also specify exactly one of the resources from the parameter list, or reset the local route to its default target.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ReplaceRoute'), Version: z.literal('2016-11-15') }),
    ),
    validator(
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
