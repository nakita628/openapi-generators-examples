import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteLocalGatewayRouteResultSchema } from '../components'

export const actionDeleteLocalGatewayRouteHandler = new Hono()
  .get(
    '/#Action=DeleteLocalGatewayRoute',
    describeRoute({
      operationId: 'GET_DeleteLocalGatewayRoute',
      description: 'Deletes the specified route from the specified local gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteLocalGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DestinationCidrBlock: z.string().exactOptional(),
        LocalGatewayRouteTableId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        DestinationPrefixListId: z.string().exactOptional(),
        Action: z.literal('DeleteLocalGatewayRoute'),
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
    '/#Action=DeleteLocalGatewayRoute',
    describeRoute({
      operationId: 'POST_DeleteLocalGatewayRoute',
      description: 'Deletes the specified route from the specified local gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteLocalGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteLocalGatewayRoute'), Version: z.literal('2016-11-15') }),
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
