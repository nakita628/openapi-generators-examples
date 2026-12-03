import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ReplaceTransitGatewayRouteResultSchema } from '../components'

export const actionReplaceTransitGatewayRouteHandler = new Hono()
  .get(
    '/#Action=ReplaceTransitGatewayRoute',
    describeRoute({
      operationId: 'GET_ReplaceTransitGatewayRoute',
      description: 'Replaces the specified route in the specified transit gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReplaceTransitGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DestinationCidrBlock: z.string(),
        TransitGatewayRouteTableId: z.string(),
        TransitGatewayAttachmentId: z.string().exactOptional(),
        Blackhole: z.stringbool().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ReplaceTransitGatewayRoute'),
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
    '/#Action=ReplaceTransitGatewayRoute',
    describeRoute({
      operationId: 'POST_ReplaceTransitGatewayRoute',
      description: 'Replaces the specified route in the specified transit gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReplaceTransitGatewayRouteResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ReplaceTransitGatewayRoute'),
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
