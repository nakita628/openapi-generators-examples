import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CreateLocalGatewayRouteResultSchema } from '../components'

export const actionCreateLocalGatewayRouteHandler = new Hono()
  .get(
    '/#Action=CreateLocalGatewayRoute',
    describeRoute({
      operationId: 'GET_CreateLocalGatewayRoute',
      description:
        '<p>Creates a static route for the specified local gateway route table. You must specify one of the following targets: </p> <ul> <li> <p> <code>LocalGatewayVirtualInterfaceGroupId</code> </p> </li> <li> <p> <code>NetworkInterfaceId</code> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateLocalGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DestinationCidrBlock: z.string().exactOptional(),
        LocalGatewayRouteTableId: z.string(),
        LocalGatewayVirtualInterfaceGroupId: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        NetworkInterfaceId: z.string().exactOptional(),
        DestinationPrefixListId: z.string().exactOptional(),
        Action: z.literal('CreateLocalGatewayRoute'),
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
    '/#Action=CreateLocalGatewayRoute',
    describeRoute({
      operationId: 'POST_CreateLocalGatewayRoute',
      description:
        '<p>Creates a static route for the specified local gateway route table. You must specify one of the following targets: </p> <ul> <li> <p> <code>LocalGatewayVirtualInterfaceGroupId</code> </p> </li> <li> <p> <code>NetworkInterfaceId</code> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateLocalGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateLocalGatewayRoute'), Version: z.literal('2016-11-15') }),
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
