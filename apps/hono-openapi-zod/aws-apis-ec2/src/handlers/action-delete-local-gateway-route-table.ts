import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteLocalGatewayRouteTableResultSchema } from '../components'

export const actionDeleteLocalGatewayRouteTableHandler = new Hono()
  .get(
    '/#Action=DeleteLocalGatewayRouteTable',
    describeRoute({
      operationId: 'GET_DeleteLocalGatewayRouteTable',
      description: ' Deletes a local gateway route table. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteLocalGatewayRouteTableResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        LocalGatewayRouteTableId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteLocalGatewayRouteTable'),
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
    '/#Action=DeleteLocalGatewayRouteTable',
    describeRoute({
      operationId: 'POST_DeleteLocalGatewayRouteTable',
      description: ' Deletes a local gateway route table. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteLocalGatewayRouteTableResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteLocalGatewayRouteTable'),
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
