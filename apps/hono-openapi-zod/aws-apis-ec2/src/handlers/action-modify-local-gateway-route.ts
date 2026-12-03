import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModifyLocalGatewayRouteResultSchema } from '../components'

export const actionModifyLocalGatewayRouteHandler = new Hono()
  .get(
    '/#Action=ModifyLocalGatewayRoute',
    describeRoute({
      operationId: 'GET_ModifyLocalGatewayRoute',
      description: 'Modifies the specified local gateway route.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyLocalGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DestinationCidrBlock: z.string().exactOptional(),
        LocalGatewayRouteTableId: z.string(),
        LocalGatewayVirtualInterfaceGroupId: z.string().exactOptional(),
        NetworkInterfaceId: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        DestinationPrefixListId: z.string().exactOptional(),
        Action: z.literal('ModifyLocalGatewayRoute'),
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
    '/#Action=ModifyLocalGatewayRoute',
    describeRoute({
      operationId: 'POST_ModifyLocalGatewayRoute',
      description: 'Modifies the specified local gateway route.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyLocalGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ModifyLocalGatewayRoute'), Version: z.literal('2016-11-15') }),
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
