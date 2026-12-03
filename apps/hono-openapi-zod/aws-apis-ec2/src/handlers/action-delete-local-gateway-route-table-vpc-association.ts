import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteLocalGatewayRouteTableVpcAssociationResultSchema } from '../components'

export const actionDeleteLocalGatewayRouteTableVpcAssociationHandler = new Hono()
  .get(
    '/#Action=DeleteLocalGatewayRouteTableVpcAssociation',
    describeRoute({
      operationId: 'GET_DeleteLocalGatewayRouteTableVpcAssociation',
      description: 'Deletes the specified association between a VPC and local gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DeleteLocalGatewayRouteTableVpcAssociationResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        LocalGatewayRouteTableVpcAssociationId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteLocalGatewayRouteTableVpcAssociation'),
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
    '/#Action=DeleteLocalGatewayRouteTableVpcAssociation',
    describeRoute({
      operationId: 'POST_DeleteLocalGatewayRouteTableVpcAssociation',
      description: 'Deletes the specified association between a VPC and local gateway route table.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DeleteLocalGatewayRouteTableVpcAssociationResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteLocalGatewayRouteTableVpcAssociation'),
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
